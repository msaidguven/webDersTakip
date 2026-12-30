import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_PROMPT_FENCE_LENGTH,
  MARKDOWN_OUTPUT_FENCE_RULE,
  getMaxBacktickRun,
  getOuterFenceLength,
  validateMarkdownCodeBlock,
  wrapPromptInMarkdownCodeBlock,
} from './markdownCodeBlock';
import { buildNewVideoSessionPrompt } from './videoSessionPrompt';

function extractInnerContent(wrapped: string): string {
  const lines = wrapped.split('\n');
  return lines.slice(1, -1).join('\n');
}

test('1. İçinde hiç kod örneği olmayan prompt varsayılan 4 backtick ile sarılır', () => {
  const content = '# Basit Görev\n\nSadece düz metin ve liste içerir.\n- Madde 1\n- Madde 2';
  const wrapped = wrapPromptInMarkdownCodeBlock(content);
  const result = validateMarkdownCodeBlock(wrapped, { expectedLanguage: 'markdown' });

  assert.equal(result.valid, true, result.errors.join(' | '));
  assert.equal(result.fenceLength, DEFAULT_PROMPT_FENCE_LENGTH);
  assert.equal(result.innerTripleFenceCount, 0);
  assert.equal(extractInnerContent(wrapped), content);
});

test('2. İçinde bir adet üç backtick kod bloğu olan prompt bölünmeden korunur', () => {
  const content = [
    '# Görev',
    '',
    'Örnek JSON:',
    '```json',
    '{ "sceneId": "scene-01", "title": "Giriş" }',
    '```',
    '',
    'Son açıklama satırı.',
  ].join('\n');

  const wrapped = wrapPromptInMarkdownCodeBlock(content);
  const result = validateMarkdownCodeBlock(wrapped, { expectedLanguage: 'markdown' });

  assert.equal(result.valid, true, result.errors.join(' | '));
  assert.equal(result.fenceLength, 4);
  assert.equal(result.innerTripleFenceCount, 2);
  assert.equal(extractInnerContent(wrapped), content);
});

test('3. İçinde birden fazla üç backtick kod bloğu olan prompt tek dış blokta kalır', () => {
  const content = [
    '# Çoklu Örnek',
    '```ts',
    'export const a = 1;',
    '```',
    'Ara açıklama.',
    '```bash',
    'npm run validate:video',
    '```',
    'Son komut:',
    '```json',
    '{ "ok": true }',
    '```',
    'Bitiş notu.',
  ].join('\n');

  const wrapped = wrapPromptInMarkdownCodeBlock(content);
  const result = validateMarkdownCodeBlock(wrapped, { expectedLanguage: 'markdown' });

  assert.equal(result.valid, true, result.errors.join(' | '));
  assert.equal(result.fenceLength, 4);
  assert.equal(result.innerTripleFenceCount, 6);
  assert.equal(extractInnerContent(wrapped), content);
});

test('4. Uzun açıklamalar ve çok sayıda Markdown başlığı içeren prompt eksiksiz korunur', () => {
  const sections = Array.from({ length: 12 }, (_, idx) => {
    return `## Bölüm ${idx + 1}\n\n### Alt Başlık ${idx + 1}.1\n\n` +
      `- Açıklama satırı A (${idx + 1})\n- Açıklama satırı B (${idx + 1})\n\n` +
      'Bu paragraf uzun bir pedagojik açıklamayı temsil eder ve hiçbir satır dışarı taşmamalıdır.';
  });
  const content = `# Ana Başlık\n\n${sections.join('\n\n')}`;
  const wrapped = wrapPromptInMarkdownCodeBlock(content);
  const result = validateMarkdownCodeBlock(wrapped, { expectedLanguage: 'markdown' });

  assert.equal(result.valid, true, result.errors.join(' | '));
  assert.equal(result.fenceLength, 4);
  assert.ok(wrapped.startsWith('````markdown\n'));
  assert.ok(wrapped.endsWith('\n````'));
  assert.equal(extractInnerContent(wrapped), content);
});

test('5. Kod, JSON ve teknik dosya talimatları içeren prompt bozulmadan sarılır', () => {
  const content = [
    '# Teknik Talimat',
    '',
    'Dosya: `app/src/video-preview/data/ornek.ts`',
    '',
    '```json',
    JSON.stringify({ sceneId: 'scene-01', pauseAfterSec: 4, cueBeats: [{ phrase: 'örnek', visualAction: 'kart aç' }] }, null, 2),
    '```',
    '',
    'Uygulama:',
    '```tsx',
    'export function SampleScene() {',
    '  return <div>Merhaba</div>;',
    '}',
    '```',
    '',
    'Doğrulama: `npx tsc --noEmit` ve `npm run lint`.',
  ].join('\n');

  const wrapped = wrapPromptInMarkdownCodeBlock(content);
  const result = validateMarkdownCodeBlock(wrapped, { expectedLanguage: 'markdown' });

  assert.equal(result.valid, true, result.errors.join(' | '));
  assert.equal(result.fenceLength, 4);
  assert.equal(result.innerTripleFenceCount, 4);
  assert.equal(extractInnerContent(wrapped), content);
});

test('6. Çok uzun video sahne planı promptu (buildNewVideoSessionPrompt) geçerli biçimde sarılır', () => {
  const longPrompt = buildNewVideoSessionPrompt({
    grade: '6. Sınıf',
    lesson: 'Fen Bilimleri',
    unit: 'Güneş Sistemi ve Tutulmalar',
    topic: 'Güneş ve Ay Tutulmaları',
    subtitle: 'Gökyüzü olayları',
    week: 2,
    pageUrl: 'https://www.derstakip.net/6-sinif/fen-bilimleri/gunes-sistemi/gunes-ve-ay-tutulmalari',
    topicId: 705,
    outcomes: [
      { code: 'F.6.1.2.1', text: 'Güneş tutulmasının nasıl oluştuğunu tahmin eder.', learningOutcome: null },
      { code: 'F.6.1.2.2', text: 'Ay tutulmasının nasıl oluştuğunu tahmin eder.', learningOutcome: null },
    ],
    highlights: [
      { title: 'Güneş Tutulması', description: 'Ay, Güneş ile Dünya arasına girer.' },
      { title: 'Ay Tutulması', description: 'Dünya, Güneş ile Ay arasına girer.' },
    ],
    sections: Array.from({ length: 6 }, (_, i) => ({
      heading: `Bölüm ${i + 1}`,
      shortExplanation: 'Kısa açıklama metni.',
      detailedExplanation: 'Detaylı öğretmen anlatımı. '.repeat(40).trim(),
      recapGroups: [{ label: 'Özet', items: ['Madde bir', 'Madde iki'] }],
      recapExample: null,
      imageAlt: null,
      noteAndAttentionBoxes: [{ label: 'Dikkat', question: 'Neden doğrudan bakılmaz?', answer: 'Gözlere zarar verir.' }],
    })),
    contentText: '',
    summary: ['Özet cümlesi 1', 'Özet cümlesi 2'],
    discussionPrompt: 'Kendi modelini tasarla.',
  });

  assert.ok(longPrompt.includes(MARKDOWN_OUTPUT_FENCE_RULE));
  assert.ok(longPrompt.length > 10000);

  const wrapped = wrapPromptInMarkdownCodeBlock(longPrompt, { language: 'markdown' });
  const result = validateMarkdownCodeBlock(wrapped, { expectedLanguage: 'markdown' });

  assert.equal(result.valid, true, result.errors.join(' | '));
  // buildNewVideoSessionPrompt içinde kural örneği olarak 4 backtick geçebilir; dinamik artış devreye girip erken kapanmayı önlemeli
  assert.ok(result.fenceLength >= 4);
  assert.equal(extractInnerContent(wrapped), longPrompt);
});

test('7. İçeriğinde 4, 5 veya 6 ardışık backtick olan uç durumlarda dış fence dinamik büyür', () => {
  for (const innerRun of [4, 5, 6]) {
    const innerFence = '`'.repeat(innerRun);
    const content = [
      '# Uç Durum Testi',
      `Satır içi örnek: ${innerFence}markdown`,
      innerFence,
      'Dış blok bu satırdan sonra da devam etmelidir.',
      innerFence,
    ].join('\n');

    assert.equal(getMaxBacktickRun(content), innerRun);
    assert.equal(getOuterFenceLength(content), innerRun + 1);

    const wrapped = wrapPromptInMarkdownCodeBlock(content);
    const result = validateMarkdownCodeBlock(wrapped, { expectedLanguage: 'markdown' });

    assert.equal(result.valid, true, `innerRun=${innerRun}: ${result.errors.join(' | ')}`);
    assert.equal(result.fenceLength, innerRun + 1);
    assert.equal(extractInnerContent(wrapped), content);
  }
});

test('Doğrulayıcı bozuk / erken kapanan / dengesiz kod bloklarını yakalar', () => {
  const prematureClose = '````markdown\n# Başlık\n````\nDışarı taşan metin\n````';
  assert.equal(validateMarkdownCodeBlock(prematureClose).valid, false);

  const unclosedInner = '````markdown\n```json\n{"a":1}\n````';
  const unclosedResult = validateMarkdownCodeBlock(unclosedInner);
  assert.equal(unclosedResult.valid, false);
  assert.ok(unclosedResult.errors.some((e) => e.includes('kapatılmamış')));

  const trailingText = '````markdown\nİçerik\n````\nEkstra sohbet';
  assert.equal(validateMarkdownCodeBlock(trailingText).valid, false);

  const tripleOuter = '```markdown\nİçerik\n```';
  const tripleResult = validateMarkdownCodeBlock(tripleOuter, { minFenceLength: 4 });
  assert.equal(tripleResult.valid, false);
  assert.ok(tripleResult.errors.some((e) => e.includes('en az 4 backtick')));
});
