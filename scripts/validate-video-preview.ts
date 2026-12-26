import fs from 'node:fs';
import path from 'node:path';
import { estimateWordTimingsFromNarration, findCueTimeSec } from '../app/src/video-preview/timeline';
import { TOPIC_VIDEO_PREVIEW_REGISTRY, findTopicVideoPreview } from '../app/src/video-preview/topicVideoRegistry';
import type { PreviewSceneDefinition } from '../app/src/video-preview/types';

interface ValidationIssue {
  slug: string;
  sceneId: string;
  componentName: string;
  severity: 'ERROR' | 'WARN';
  code: string;
  message: string;
}

function normalizeWordToken(token: string): string {
  return token
    .toLocaleLowerCase('tr-TR')
    .replace(/[^\p{L}\p{N}]+/gu, '')
    .trim();
}

function countPhraseHits(narrationText: string, phrase: string): number {
  const words = narrationText
    .split(/\s+/)
    .map(normalizeWordToken)
    .filter(Boolean);
  const tokens = phrase
    .split(/\s+/)
    .map(normalizeWordToken)
    .filter(Boolean);
  if (words.length === 0 || tokens.length === 0) return 0;

  let hits = 0;
  for (let i = 0; i <= words.length - tokens.length; i++) {
    let matched = true;
    for (let offset = 0; offset < tokens.length; offset++) {
      const w = words[i + offset];
      const tok = tokens[offset];
      if (!w || (!w.includes(tok) && w !== tok)) {
        matched = false;
        break;
      }
    }
    if (matched) {
      hits += 1;
    }
  }
  return hits;
}

function getSceneNarrationText(scene: PreviewSceneDefinition): string {
  if (scene.narrationSegments && scene.narrationSegments.length > 0) {
    return scene.narrationSegments.map((s) => s.text).join(' ');
  }
  return scene.narrationScript || '';
}

function collectSceneSources(): Map<string, { filePath: string; body: string }> {
  const scenesRoot = path.resolve(process.cwd(), 'app/src/video-preview/scenes');
  const map = new Map<string, { filePath: string; body: string }>();

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!entry.name.endsWith('.tsx')) continue;
      const content = fs.readFileSync(full, 'utf8');
      const exportRegex = /export\s+function\s+([A-Za-z0-9_]+)\s*\(/g;
      const matches = Array.from(content.matchAll(exportRegex));
      for (let i = 0; i < matches.length; i++) {
        const fnName = matches[i][1];
        const startIdx = matches[i].index ?? 0;
        const endIdx = i + 1 < matches.length ? (matches[i + 1].index ?? content.length) : content.length;
        map.set(fnName, {
          filePath: path.relative(process.cwd(), full),
          body: content.slice(startIdx, endIdx),
        });
      }
    }
  }

  walk(scenesRoot);
  return map;
}

function extractCueCalls(
  body: string
): Array<{ fn: string; phrase: string; occurrence: number; fallbackProgress?: number; isAnswerReveal?: boolean }> {
  const results: Array<{
    fn: string;
    phrase: string;
    occurrence: number;
    fallbackProgress?: number;
    isAnswerReveal?: boolean;
  }> = [];

  // cueProgress(props, 'phrase', fallbackStart, fallbackEnd, windowSec?, occurrence?)
  const cueProgRe = /cueProgress\s*\(\s*props\s*,\s*['"`]([^'"`]+)['"`]([^)]*)\)/g;
  for (const m of body.matchAll(cueProgRe)) {
    const tailParts = (m[2] || '').split(',').map((s) => s.trim()).filter(Boolean);
    const occRaw = tailParts.length >= 4 ? Number(tailParts[3]) : 1;
    results.push({
      fn: 'cueProgress',
      phrase: m[1],
      occurrence: Number.isFinite(occRaw) && occRaw >= 1 ? occRaw : 1,
    });
  }

  // hasReachedCue(props, 'phrase', fallbackProgress, occurrence?)
  const reachedRe = /([^\n]{0,40})hasReachedCue\s*\(\s*props\s*,\s*['"`]([^'"`]+)['"`]\s*,\s*([0-9.]+)(?:\s*,\s*(\d+))?/g;
  for (const m of body.matchAll(reachedRe)) {
    const prefix = m[1] || '';
    const phrase = m[2];
    const fb = Number(m[3]);
    const occ = m[4] ? Number(m[4]) : 1;
    const isAnswerReveal =
      /(?:doğru cevap|cevap\b)/i.test(phrase) ||
      /(?:ans\d*|reveal\d*|showAnswer|revealed)\s*=/i.test(prefix);
    results.push({
      fn: 'hasReachedCue',
      phrase,
      occurrence: occ,
      fallbackProgress: Number.isFinite(fb) ? fb : undefined,
      isAnswerReveal,
    });
  }

  // cueStage(props, [ { phrase: '...', occurrence?: 2, ... }, ... ])
  const stageBlockRe = /cueStage\s*\(\s*props\s*,\s*\[([\s\S]*?)\]/g;
  for (const blockMatch of body.matchAll(stageBlockRe)) {
    const block = blockMatch[1];
    const itemRe = /\{[^}]*phrase\s*:\s*['"`]([^'"`]+)['"`][^}]*\}/g;
    for (const itemMatch of block.matchAll(itemRe)) {
      const occMatch = itemMatch[0].match(/occurrence\s*:\s*(\d+)/);
      results.push({
        fn: 'cueStage',
        phrase: itemMatch[1],
        occurrence: occMatch ? Number(occMatch[1]) : 1,
      });
    }
  }

  return results;
}

function detectStaticProgressSlicing(body: string): string[] {
  const findings: string[] = [];
  if (/Math\.floor\s*\(\s*progress\s*\*/.test(body)) {
    findings.push('Math.floor(progress * ...) ile eşit dilimleme');
  }
  if (/(?:stage|step|stepIndex|group|qIdx|activeIdx|part)\s*=[\s\S]{0,140}?\bprogress\s*(?:<|<=|>|>=)\s*0\.\d+/.test(body)) {
    findings.push('progress < / >= 0.xx ile sabit aşama bölme');
  }
  if (/(?:showAnswer|revealed)\s*=[\s\S]{0,60}?(?:localT|progress)\s*(?:>|>=)\s*0\.\d+/.test(body)) {
    findings.push('showAnswer/revealed sabit progress/localT eşiğine bağlı');
  }
  if (/(?:0\.\d+\s*\*\s*durationSec|durationSec\s*\*\s*0\.\d+)\s*-\s*sceneTime/.test(body)) {
    findings.push('Geri sayım (remainingSec) sabit durationSec * 0.xx - sceneTime ile hesaplanıyor; cueRemainingSec kullanılmalı');
  }
  return findings;
}

function detectUnroundedTrig(body: string): boolean {
  const lines = body.split('\n');
  for (const line of lines) {
    if (!/Math\.(?:sin|cos|tan)\s*\(/.test(line)) continue;
    if (/\.toFixed\s*\(|round\d*\s*\(|Math\.round\s*\(/.test(line)) continue;
    return true;
  }
  return false;
}

/**
 * Detects collisions where a centered <ThinkTimer y={...} /> overlaps a centered
 * <text x="640" y="..." /> or sits too close to a bottom caption/label.
 * ThinkTimer height is 48px centered at y (top = y-24, bottom = y+24).
 */
function detectThinkTimerOverlap(body: string): Array<{ code: string; message: string }> {
  const findings: Array<{ code: string; message: string }> = [];
  const timerMatches = Array.from(body.matchAll(/<ThinkTimer\b[^>]*\by=\{(\d+)\}/g));
  if (timerMatches.length === 0) return findings;

  const textMatches = Array.from(
    body.matchAll(/<text\b[^>]*\bx=(?:"640"|\{640\})[^>]*\by=(?:"(\d+)"|\{(\d+)\})/g)
  );

  for (const tm of timerMatches) {
    const ty = Number(tm[1]);
    const top = ty - 24;
    const bottom = ty + 24;
    for (const tx of textMatches) {
      const y = Number(tx[1] || tx[2]);
      // Text baseline sits near y; font glyphs typically span [y-22, y+6]
      const textTop = y - 22;
      const textBottom = y + 6;
      const overlaps = textBottom + 12 >= top && textTop - 12 <= bottom;
      if (overlaps) {
        findings.push({
          code: 'THINK_TIMER_OVERLAP',
          message: `ThinkTimer (y=${ty}, kutu ${top}..${bottom}) ile ortalanmış <text y=${y}> çakışıyor veya 12px'ten yakın. Dikey boşluğu en az 24–36px yap.`,
        });
      }
    }
  }
  return findings;
}

/**
 * Detects top-level absolute/translated sibling cards (<rect> with fixed x,y,width,height)
 * whose bounding boxes overlap inside a single SVG scene.
 */
function detectBottomTextInSubtitleZone(body: string): string[] {
  const findings: string[] = [];
  // Look for standalone <text x="640" y="640..710"> that would sit directly under the bottom subtitle pill
  const textMatches = Array.from(
    body.matchAll(/<text\b[^>]*\bx=(?:"640"|\{640\})[^>]*\by=(?:"(\d+)"|\{(\d+)\})/g)
  );
  for (const tx of textMatches) {
    const y = Number(tx[1] || tx[2]);
    if (y >= 638 && y <= 715) {
      findings.push(`Ortalanmış <text y=${y}> alt altyazı şeridi bölgesine (y>=638) giriyor.`);
    }
  }
  return findings;
}

function detectVisualQualityIssues(body: string): Array<{
  severity: 'ERROR' | 'WARN';
  code: string;
  message: string;
}> {
  const findings: Array<{ severity: 'ERROR' | 'WARN'; code: string; message: string }> = [];

  // 1. Aynı className içinde absolute + relative çakışması
  const classNameRe = /className\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/g;
  for (const m of body.matchAll(classNameRe)) {
    const cls = m[1] || m[2] || m[3] || '';
    if (/\babsolute\b/.test(cls) && /\brelative\b/.test(cls)) {
      findings.push({
        severity: 'ERROR',
        code: 'ABSOLUTE_RELATIVE_CONFLICT',
        message: `Aynı className içinde "absolute" ve "relative" birlikte kullanılmış ("${cls.slice(0, 60)}...").`,
      });
    }
  }

  // 2. Koyu/lacivert blok kullanımı (optik/uzay deney penceresi dışındaysa kontrol edilmeli)
  if (/\bbg-slate-9(?:00|50)\b/.test(body)) {
    findings.push({
      severity: 'WARN',
      code: 'DARK_THEME_BLOCK',
      message: 'bg-slate-900/950 kullanılmış; yalnızca optik/uzay gibi fiziksel karanlık deney pencerelerinde izin verilir.',
    });
  }

  // 3. Sahte metin çubuğu (bar-placeholder) şüphesi
  if (/h-(?:1\.5|2|2\.5|3)\b[^>]*rounded-full[^>]*bg-(?:slate|gray|zinc)-|bg-(?:slate|gray|zinc)-[^>]*rounded-full[^>]*h-(?:1\.5|2|2\.5|3)\b/.test(body)) {
    findings.push({
      severity: 'WARN',
      code: 'BAR_PLACEHOLDER',
      message: 'Yatay çubuklarla sahte metin satırı (bar-placeholder) çizilmiş olabilir; belge/kitabe öğelerinde gerçek metin kullanılmalı.',
    });
  }

  // 4. <img> içinde object-cover kullanımı (tarihi eserlerde object-contain olmalı)
  if (/<img\b[^>]*object-cover/i.test(body)) {
    findings.push({
      severity: 'WARN',
      code: 'OBJECT_COVER_IMG',
      message: '<img> üzerinde object-cover kullanılmış; tarihi eser/anıt/yazıt görsellerinde kırpma olmaması için object-contain tercih edilmelidir.',
    });
  }

  // 5. Gerçek görsel (<img>) veya harita (EurasiaAtlasMap) olmadan yoğun ham SVG <path>/<polygon>
  const hasRealImg = /<img\b/i.test(body) || /EurasiaAtlasMap/.test(body);
  const rawVectorCount = (body.match(/<(?:path|polygon)\b/g) || []).length;
  if (!hasRealImg && rawVectorCount >= 4) {
    findings.push({
      severity: 'WARN',
      code: 'HAM_SVG_CLIPART_RISK',
      message: `<img> veya EurasiaAtlasMap olmadan ${rawVectorCount} adet ham <path>/<polygon> çizimi var; gerçek fotoğraf (public/video-assets/) yerine SVG clipart kullanılmadığından emin olun.`,
    });
  }

  // 6. VideoStageFrame / FenStage caption (top-[590px] => alttan 130px) ile bottom-[Npx] içerik çakışması
  if (/\bcaption\s*=/.test(body)) {
    const bottomMatches = Array.from(body.matchAll(/\bbottom-\[(\d+)px\]/g));
    for (const bm of bottomMatches) {
      const bottomPx = Number(bm[1]);
      if (Number.isFinite(bottomPx) && bottomPx < 138) {
        findings.push({
          severity: 'ERROR',
          code: 'CAPTION_OVERLAP_RISK',
          message: `Sahne caption (y=590, alttan 130px) kullanıyor ancak içerik kutusu bottom-[${bottomPx}px] ile bunun altına iniyor. Çakışmayı önlemek için en az bottom-[144px] yapın veya caption'ı kaldırın.`,
        });
      }
    }
  }

  // 7. SVG FocusCard/rect alt kenarının y>=635 altyazı bölgesine girmesi
  const cardMatches = Array.from(
    body.matchAll(/<FocusCard\b[^>]*\by=\{(\d+)\}[^>]*\bh=\{(\d+)\}/g)
  );
  for (const cm of cardMatches) {
    const cy = Number(cm[1]);
    const ch = Number(cm[2]);
    if (cy + ch >= 638) {
      findings.push({
        severity: 'WARN',
        code: 'SUBTITLE_ZONE_CARD',
        message: `FocusCard (y=${cy}, h=${ch}, alt=${cy + ch}) alt altyazı güvenlik bölgesine (y>=638) giriyor.`,
      });
    }
  }

  return findings;
}

async function main() {
  const args = process.argv.slice(2);
  const slugArgIdx = args.indexOf('--slug');
  const urlArgIdx = args.indexOf('--url');
  let filterSlug = slugArgIdx >= 0 ? args[slugArgIdx + 1] : null;
  const rawUrl = urlArgIdx >= 0 ? args[urlArgIdx + 1] : null;

  if (!filterSlug && rawUrl) {
    const previewMatch = rawUrl.match(/\/video-onizleme\/([^/?#]+)/i);
    if (previewMatch?.[1]) {
      filterSlug = previewMatch[1];
    } else {
      const byTopic = findTopicVideoPreview(rawUrl);
      if (byTopic) {
        filterSlug = byTopic.slug;
      } else {
        const bySlug = TOPIC_VIDEO_PREVIEW_REGISTRY.find((item) => item.slug === rawUrl.trim());
        if (bySlug) {
          filterSlug = bySlug.slug;
        } else {
          console.error(`\n[HATA] Verilen URL veya slug kayıtlı bir videoyla eşleşmedi: ${rawUrl}\n`);
          process.exitCode = 1;
          return;
        }
      }
    }
  }

  const sceneSources = collectSceneSources();
  const issues: ValidationIssue[] = [];

  for (const entry of TOPIC_VIDEO_PREVIEW_REGISTRY) {
    if (filterSlug && entry.slug !== filterSlug) continue;
    const loaded = await entry.load();

    for (const scene of loaded.project.scenes) {
      const comp = loaded.sceneComponents[scene.id];
      const compName = comp?.name || '';
      const source = compName ? sceneSources.get(compName) : undefined;
      if (!source) continue; // LessonIntroScene veya anonim bileşen olabilir

      const narrationText = getSceneNarrationText(scene);
      const cueCalls = extractCueCalls(source.body);
      const estimatedTimings = estimateWordTimingsFromNarration(scene);
      const totalPause = (scene.narrationSegments || []).reduce(
        (sum, s) => sum + Math.max(0, Number(s.pauseAfterSec || 0)),
        0
      );
      const estTotalDur = Math.max(scene.durationSec, totalPause + 1);

      for (const cue of cueCalls) {
        const hits = countPhraseHits(narrationText, cue.phrase);
        if (hits === 0) {
          issues.push({
            slug: entry.slug,
            sceneId: scene.id,
            componentName: compName,
            severity: 'ERROR',
            code: 'DEAD_CUE',
            message: `${cue.fn}("${cue.phrase}") metinde hiç geçmiyor (fallback'e düşer).`,
          });
        } else if (hits < cue.occurrence) {
          issues.push({
            slug: entry.slug,
            sceneId: scene.id,
            componentName: compName,
            severity: 'ERROR',
            code: 'CUE_OCCURRENCE',
            message: `${cue.fn}("${cue.phrase}", occ=${cue.occurrence}) metinde yalnızca ${hits} kez geçiyor.`,
          });
        } else if (
          cue.fn === 'hasReachedCue' &&
          cue.isAnswerReveal &&
          typeof cue.fallbackProgress === 'number'
        ) {
          const estStartSec = findCueTimeSec(estimatedTimings, cue.phrase, cue.occurrence);
          if (estStartSec !== null) {
            const estProgress = estStartSec / estTotalDur;
            if (cue.fallbackProgress < estProgress - 0.03) {
              issues.push({
                slug: entry.slug,
                sceneId: scene.id,
                componentName: compName,
                severity: 'ERROR',
                code: 'EARLY_ANSWER_FALLBACK',
                message: `hasReachedCue("${cue.phrase}", occ=${cue.occurrence}) fallbackProgress=${cue.fallbackProgress.toFixed(3)} çok erken (tahmini konuşma konumu ≈ ${estProgress.toFixed(3)}). Seçenekler okunmadan veya düşünme süresi bitmeden cevap görünebilir.`,
              });
            }
          }
        }
      }

      const staticFindings = detectStaticProgressSlicing(source.body);
      for (const finding of staticFindings) {
        issues.push({
          slug: entry.slug,
          sceneId: scene.id,
          componentName: compName,
          severity: 'WARN',
          code: 'STATIC_PROGRESS_SLICE',
          message: `${finding} (${source.filePath}).`,
        });
      }

      if (detectUnroundedTrig(source.body)) {
        issues.push({
          slug: entry.slug,
          sceneId: scene.id,
          componentName: compName,
          severity: 'WARN',
          code: 'UNROUNDED_TRIG',
          message: `Math.sin/cos/tan sonucu yuvarlanmadan (.toFixed(2) vb.) kullanılıyor; SSR hydration uyuşmazlığı riski var (${source.filePath}).`,
        });
      }

      const hasPause = Boolean(scene.narrationSegments?.some((s) => (s.pauseAfterSec || 0) > 0));
      if (hasPause && cueCalls.length === 0) {
        issues.push({
          slug: entry.slug,
          sceneId: scene.id,
          componentName: compName,
          severity: 'ERROR',
          code: 'PAUSE_WITHOUT_CUE',
          message: `Sahne narrationSegments içinde pauseAfterSec içeriyor ancak cueStage/hasReachedCue/cueProgress kullanmıyor.`,
        });
      }

      for (const overlap of detectThinkTimerOverlap(source.body)) {
        issues.push({
          slug: entry.slug,
          sceneId: scene.id,
          componentName: compName,
          severity: 'ERROR',
          code: overlap.code,
          message: `${overlap.message} (${source.filePath}).`,
        });
      }

      for (const subMsg of detectBottomTextInSubtitleZone(source.body)) {
        issues.push({
          slug: entry.slug,
          sceneId: scene.id,
          componentName: compName,
          severity: 'WARN',
          code: 'SUBTITLE_ZONE_TEXT',
          message: `${subMsg} (${source.filePath}).`,
        });
      }

      for (const vq of detectVisualQualityIssues(source.body)) {
        issues.push({
          slug: entry.slug,
          sceneId: scene.id,
          componentName: compName,
          severity: vq.severity,
          code: vq.code,
          message: `${vq.message} (${source.filePath}).`,
        });
      }
    }
  }

  const errors = issues.filter((i) => i.severity === 'ERROR');
  const warnings = issues.filter((i) => i.severity === 'WARN');

  console.log(`\nVideo Önizleme Zamanlama Kontrolü: ${errors.length} hata, ${warnings.length} uyarı\n`);
  for (const issue of issues) {
    console.log(`[${issue.severity}] ${issue.slug} | ${issue.sceneId} (${issue.componentName}) -> ${issue.code}: ${issue.message}`);
  }

  if (errors.length > 0) {
    process.exitCode = 1;
  }
}

void main();
