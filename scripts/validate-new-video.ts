import fs from 'node:fs';
import path from 'node:path';
import { NEW_VIDEO_REGISTRY } from '../app/src/videos/registry';
import {
  applyPronunciationRules,
  findUnknownForeignTerms,
} from '../app/studio/tts/pronunciationLexicon';
import type { VideoLessonDefinition } from '../app/src/video-core/types';

interface ValidationIssue {
  slug: string;
  severity: 'ERROR' | 'WARN';
  code: string;
  message: string;
}

const IGNORED_ACRONYMS = new Set([
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
  'A',
  'B',
  'C',
  'D',
  'E',
  'H2O',
  'CO2',
  'O2',
  'TL',
  'KM',
  'CM',
  'MM',
  'DM',
]);

function extractUppercaseAcronyms(text: string): string[] {
  const matches = text.match(/\b[A-ZÇĞİÖŞÜ]{2,6}\b/g) || [];
  const out = new Set<string>();
  for (const m of matches) {
    if (IGNORED_ACRONYMS.has(m)) continue;
    out.add(m);
  }
  return Array.from(out);
}

function validateDefinition(def: VideoLessonDefinition): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const { slug, chapters, sentences } = def;

  if (sentences.length === 0) {
    issues.push({
      slug,
      severity: 'ERROR',
      code: 'EMPTY_SENTENCES',
      message: 'Videoda hiç anlatım cümlesi yok.',
    });
    return issues;
  }

  // 1. Benzersiz ID & boş metin kontrolü
  const seenIds = new Set<string>();
  for (const s of sentences) {
    if (seenIds.has(s.id)) {
      issues.push({
        slug,
        severity: 'ERROR',
        code: 'DUPLICATE_SENTENCE_ID',
        message: `Yinelenen cümle kimliği: "${s.id}"`,
      });
    }
    seenIds.add(s.id);

    if (!s.text || !s.text.trim()) {
      issues.push({
        slug,
        severity: 'ERROR',
        code: 'EMPTY_SENTENCE_TEXT',
        message: `Boş cümle metni: "${s.id}"`,
      });
    }
  }

  // 2. Intro & Outro kontrolü
  const hasIntro = sentences.some((s) => s.cue === 'intro');
  const hasOutro = sentences.some((s) => s.cue === 'outro');
  if (!hasIntro) {
    issues.push({
      slug,
      severity: 'WARN',
      code: 'MISSING_INTRO',
      message: 'Videoda cue="intro" açılış cümlesi bulunamadı.',
    });
  }
  if (!hasOutro) {
    issues.push({
      slug,
      severity: 'WARN',
      code: 'MISSING_OUTRO',
      message: 'Videoda cue="outro" kapanış cümlesi bulunamadı.',
    });
  }

  // 3. İçerik bölümlerinde bumper, özet ve 4 sn düşünmeli soru sırası kontrolü
  for (const ch of chapters) {
    const chSentences = sentences.filter((s) => s.chapterId === ch.id);
    if (chSentences.length === 0) {
      issues.push({
        slug,
        severity: 'WARN',
        code: 'EMPTY_CHAPTER',
        message: `Bölüm ${ch.id} ("${ch.title}") içinde hiç cümle yok.`,
      });
      continue;
    }

    const isIntroOrOutroChapter = chSentences.every(
      (s) => s.cue === 'intro' || s.cue === 'outro',
    );
    if (isIntroOrOutroChapter) continue;

    const firstCue = chSentences[0]?.cue;
    if (firstCue !== 'bumper') {
      issues.push({
        slug,
        severity: 'WARN',
        code: 'MISSING_BUMPER',
        message: `Bölüm ${ch.id} ("${ch.title}") tam ekran bölüm geçiş kartı (cue="bumper") ile başlamıyor.`,
      });
    } else if ((chSentences[0].pauseAfterSec ?? 0) < 0.5) {
      issues.push({
        slug,
        severity: 'WARN',
        code: 'SHORT_BUMPER_PAUSE',
        message: `Bölüm ${ch.id} bumper cümlesinde nefes aralığı (pauseAfterSec >= 0.8) eksik veya çok kısa.`,
      });
    }

    const hasSummary = chSentences.some((s) => s.cue === 'summary');
    if (!hasSummary) {
      issues.push({
        slug,
        severity: 'WARN',
        code: 'MISSING_SUMMARY',
        message: `Bölüm ${ch.id} ("${ch.title}") sonunda bölüm özeti (cue="summary") bulunamadı.`,
      });
    }

    const qIdx = chSentences.findIndex((s) => s.cue === 'quiz-question');
    const thinkIdx = chSentences.findIndex((s) => s.cue === 'quiz-think');
    const ansIdx = chSentences.findIndex((s) => s.cue === 'quiz-answer');

    if (qIdx === -1 || thinkIdx === -1 || ansIdx === -1) {
      issues.push({
        slug,
        severity: 'WARN',
        code: 'INCOMPLETE_QUIZ',
        message: `Bölüm ${ch.id} ("${ch.title}") soru akışı eksik (quiz-question, quiz-think, quiz-answer beklenir).`,
      });
    } else {
      if (!(qIdx < thinkIdx && thinkIdx < ansIdx)) {
        issues.push({
          slug,
          severity: 'ERROR',
          code: 'QUIZ_ORDER_ERROR',
          message: `Bölüm ${ch.id} soru sırası hatalı: cevap, soru ve düşünme süresinden sonra gelmelidir.`,
        });
      }
      const thinkSentence = chSentences[thinkIdx];
      if ((thinkSentence.pauseAfterSec ?? 0) < 4) {
        issues.push({
          slug,
          severity: 'ERROR',
          code: 'SHORT_THINK_PAUSE',
          message: `Bölüm ${ch.id} quiz-think cümlesinde pauseAfterSec=${thinkSentence.pauseAfterSec ?? 0}s (en az 4 sn olmalı).`,
        });
      }

      // quiz-question cümlesinde A, B, C, D şıklarının da seslendirilip seslendirilmediğini kontrol et
      const quizQuestionText = chSentences
        .filter((s) => s.cue === 'quiz-question')
        .map((s) => s.text)
        .join(' ');
      const hasAllOptions = ['A', 'B', 'C', 'D'].every((letter) =>
        new RegExp(`(?<![\\p{L}\\d])${letter}(?:[:)]|\\s+(?:seçene\\p{L}+|şıkk\\p{L}+))`, 'u').test(
          quizQuestionText,
        ),
      );
      if (!hasAllOptions) {
        issues.push({
          slug,
          severity: 'ERROR',
          code: 'QUIZ_OPTIONS_NOT_NARRATED',
          message: `Bölüm ${ch.id} quiz-question metninde A, B, C, D şıklarının tamamı okunmuyor (VIDEO_KURALLARI.md Madde 7).`,
        });
      }
    }
  }

  // 4. Geçiş çeşitliliği kontrolü (VIDEO_KURALLARI.md Madde 4 — en az 3 farklı geçiş)
  const usedTransitions = sentences
    .map((s) => s.transition)
    .filter((t): t is NonNullable<typeof t> => Boolean(t && t !== 'none'));
  const distinctTransitions = new Set(usedTransitions);
  if (usedTransitions.length < 4 || distinctTransitions.size < 3) {
    issues.push({
      slug,
      severity: 'ERROR',
      code: 'LOW_TRANSITION_VARIETY',
      message: `Sahne geçişi çeşitliliği yetersiz (${distinctTransitions.size} farklı tür, ${usedTransitions.length} geçiş). Yeni videolarda en az 3 farklı VideoSentence.transition türü kullanılmalıdır.`,
    });
  } else {
    const counts = new Map<string, number>();
    for (const tr of usedTransitions) {
      counts.set(tr, (counts.get(tr) ?? 0) + 1);
    }
    const maxCount = Math.max(...counts.values());
    if (maxCount / usedTransitions.length > 0.75) {
      issues.push({
        slug,
        severity: 'WARN',
        code: 'MONOTONOUS_TRANSITIONS',
        message: `Sahne geçişlerinin %75'inden fazlası aynı türde (${usedTransitions.length} geçiş). Çeşitlendirme önerilir.`,
      });
    }
  }

  // 4b. Sinematik hareket kiti & kelime senkronu kullanım kontrolü (app/src/videos/<slug>/)
  const videoDir = path.resolve(process.cwd(), 'app', 'src', 'videos', slug);
  if (fs.existsSync(videoDir)) {
    const collectSource = (dir: string): string => {
      let buf = '';
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) buf += collectSource(full);
        else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
          buf += '\n' + fs.readFileSync(full, 'utf8');
        }
      }
      return buf;
    };
    const src = collectSource(videoDir);
    const hasCameraOrParallax = /\b(CinematicCameraLayer|ParallaxDepthLayer|SceneRevealMask)\b/.test(src);
    const hasPhraseSync = /\b(phraseProgress|hasReachedPhrase)\b/.test(src);
    if (!hasCameraOrParallax) {
      issues.push({
        slug,
        severity: 'ERROR',
        code: 'MISSING_CINEMATIC_MOTION',
        message: `Sinematik kamera/derinlik kiti (CinematicCameraLayer / ParallaxDepthLayer) kullanılmamış (VIDEO_KURALLARI.md Madde 4).`,
      });
    }
    if (!hasPhraseSync) {
      issues.push({
        slug,
        severity: 'ERROR',
        code: 'MISSING_PHRASE_SYNC',
        message: `Kelime bazlı mikro senkron (phraseProgress / hasReachedPhrase) kullanılmamış (VIDEO_KURALLARI.md Madde 4).`,
      });
    }
  }

  // 5. Telaffuz sözlüğü & büyük harfli kısaltma kontrolü
  const fullNarration = sentences.map((s) => s.text).join(' ');
  const unknownAcronyms = extractUppercaseAcronyms(fullNarration).filter((ac) => {
    const transformed = applyPronunciationRules({
      text: ac,
      isMultilingual: false,
      pushToken: () => '__HANDLED__',
    });
    return transformed === ac;
  });
  if (unknownAcronyms.length > 0) {
    issues.push({
      slug,
      severity: 'WARN',
      code: 'UNKNOWN_ACRONYMS',
      message: `pronunciationLexicon.ts içinde karşılığı olmayan kısaltmalar: ${unknownAcronyms.join(', ')}`,
    });
  }

  const unknownForeign = findUnknownForeignTerms(fullNarration);
  if (unknownForeign.length > 0) {
    issues.push({
      slug,
      severity: 'WARN',
      code: 'UNKNOWN_FOREIGN_TERMS',
      message: `Telaffuz sözlüğünde kontrol edilmesi önerilen yabancı terimler: ${unknownForeign.slice(0, 8).join(', ')}`,
    });
  }

  return issues;
}

async function main() {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf('--slug');
  const filterSlug = slugIdx >= 0 ? args[slugIdx + 1] : null;

  const entries = filterSlug
    ? NEW_VIDEO_REGISTRY.filter((e) => e.slug === filterSlug)
    : NEW_VIDEO_REGISTRY;

  if (entries.length === 0) {
    console.error(
      filterSlug
        ? `NEW_VIDEO_REGISTRY içinde "${filterSlug}" bulunamadı.`
        : 'NEW_VIDEO_REGISTRY boş.',
    );
    process.exit(1);
  }

  let errorCount = 0;
  let warnCount = 0;

  for (const entry of entries) {
    const def = await entry.load();
    const issues = validateDefinition(def);
    const errs = issues.filter((i) => i.severity === 'ERROR');
    const warns = issues.filter((i) => i.severity === 'WARN');
    errorCount += errs.length;
    warnCount += warns.length;

    const status = errs.length > 0 ? 'FAIL' : warns.length > 0 ? 'WARN' : 'OK';
    console.log(
      `[${status}] ${entry.slug} (${def.chapters.length} bölüm, ${def.sentences.length} cümle) — ${errs.length} hata, ${warns.length} uyarı`,
    );
    for (const issue of issues) {
      console.log(`  - [${issue.severity}] ${issue.code}: ${issue.message}`);
    }
  }

  console.log(`\nÖzet: ${entries.length} video tarandı, ${errorCount} hata, ${warnCount} uyarı.`);
  if (errorCount > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('Doğrulama hatası:', err);
  process.exit(1);
});
