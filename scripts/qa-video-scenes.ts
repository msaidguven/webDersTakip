import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import puppeteer, { type Page } from 'puppeteer-core';
import { NEW_VIDEO_REGISTRY } from '../app/src/videos/registry';
import type { VideoFrameContext, VideoLessonDefinition, VideoSentence } from '../app/src/video-core/types';

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];

function findChromeExecutable(): string {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error('Yerel Chrome/Edge çalıştırılabilir dosyası bulunamadı.');
}

function loadBuiltCss(): string {
  const cssDir = path.resolve(process.cwd(), '.next', 'static', 'css');
  if (!fs.existsSync(cssDir)) return '';
  try {
    return fs
      .readdirSync(cssDir)
      .filter((f) => f.endsWith('.css'))
      .map((f) => fs.readFileSync(path.join(cssDir, f), 'utf8'))
      .join('\n');
  } catch {
    return '';
  }
}

const FALLBACK_UTILITY_CSS = `
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
.relative { position: relative; }
.absolute { position: absolute; }
.inset-0 { inset: 0; }
.w-full { width: 100%; }
.h-full { height: 100%; }
.h-auto { height: auto; }
.flex { display: flex; }
.inline-flex { display: inline-flex; }
.flex-col { flex-direction: column; }
.flex-1 { flex: 1 1 0%; }
.min-h-0 { min-height: 0; }
.items-center { align-items: center; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.grid { display: grid; }
.grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.overflow-hidden { overflow: hidden; }
.pointer-events-none { pointer-events: none; }
.select-none { user-select: none; }
.z-10 { z-index: 10; }
.z-20 { z-index: 20; }
.mx-auto { margin-left: auto; margin-right: auto; }
.p-4 { padding: 1rem; }
.p-6 { padding: 1.5rem; }
.rounded-full { border-radius: 9999px; }
.rounded-xl { border-radius: 0.75rem; }
.rounded-lg { border-radius: 0.5rem; }
.font-bold { font-weight: 700; }
.font-extrabold { font-weight: 800; }
.font-semibold { font-weight: 600; }
.font-black { font-weight: 900; }
.uppercase { text-transform: uppercase; }
.leading-tight { line-height: 1.25; }
.leading-snug { line-height: 1.375; }
.shrink-0 { flex-shrink: 0; }
.max-w-4xl { max-width: 56rem; }
.text-xl { font-size: 1.25rem; line-height: 1.75rem; }
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
@media (min-width: 640px) {
  .sm\\:p-6 { padding: 1.5rem; }
  .sm\\:text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
}
`;

interface SceneSample {
  key: string;
  chapterId: number;
  cue: string;
  sentence: VideoSentence;
  index: number;
}

function collectUniqueSceneSamples(def: VideoLessonDefinition): SceneSample[] {
  const byKey = new Map<string, SceneSample>();
  def.sentences.forEach((s, idx) => {
    const cue = s.cue ?? `s-${idx}`;
    const key = `ch${s.chapterId}_${cue}`;
    // Aynı cue birden fazla cümle içeriyorsa son cümleyi al (tüm aşamalar açılmış hali)
    byKey.set(key, { key, chapterId: s.chapterId, cue, sentence: s, index: idx });
  });
  return Array.from(byKey.values());
}

function buildFrameContext(def: VideoLessonDefinition, sample: SceneSample): VideoFrameContext {
  const totalDuration = Math.max(60, def.sentences.length * 6);
  const sentenceDuration = 6 + (sample.sentence.pauseAfterSec ?? 0);
  const currentTimeSec = sample.index * 6 + 4.5;
  return {
    currentTimeSec,
    durationSec: totalDuration,
    chapterId: sample.chapterId,
    sentence: sample.sentence,
    sentenceTimeSec: sentenceDuration * 0.85,
    sentenceProgress: 0.85,
    sentenceDurationSec: sentenceDuration,
    chapterProgress: 0.75,
    previousCue: null,
    cueElapsedSec: 4.5,
    wordTimings: [],
    isPlaying: false,
  };
}

interface QaIssue {
  type: 'SVG_TEXT_OVERLAP' | 'SVG_TEXT_CLIP' | 'SVG_RECT_OVERFLOW' | 'HEADER_BADGE_OVERLAP';
  detail: string;
}

async function inspectCurrentScene(page: Page): Promise<QaIssue[]> {
  return page.evaluate(() => {
    const issues: QaIssue[] = [];

    // 1. SVG <text> çakışmaları, SVG taşması ve kapsayıcı pill/rect taşması
    const svgs = Array.from(document.querySelectorAll('svg')).filter((svg) => {
      if (svg.getAttribute('aria-hidden') === 'true') return false;
      const r = svg.getBoundingClientRect();
      return r.width >= 180 && r.height >= 90;
    });

    for (const svg of svgs) {
      const svgRect = svg.getBoundingClientRect();
      const texts = Array.from(svg.querySelectorAll('text'))
        .map((el) => {
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) < 0.08) {
            return null;
          }
          const raw = (el.textContent || '').trim();
          if (!raw) return null;
          const rect = el.getBoundingClientRect();
          if (rect.width < 1 || rect.height < 1) return null;
          return { el, text: raw, rect };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      // 1a. SVG dışına taşma
      for (const item of texts) {
        if (
          item.rect.left < svgRect.left - 4 ||
          item.rect.right > svgRect.right + 4 ||
          item.rect.top < svgRect.top - 4 ||
          item.rect.bottom > svgRect.bottom + 4
        ) {
          issues.push({
            type: 'SVG_TEXT_CLIP',
            detail: `"${item.text}" SVG çerçevesinden taşıyor`,
          });
        }
      }

      // 1b. İki <text> üst üste binmesi
      for (let i = 0; i < texts.length; i++) {
        for (let j = i + 1; j < texts.length; j++) {
          const a = texts[i];
          const b = texts[j];
          const overlapW = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
          const overlapH = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top);
          if (overlapW > 3 && overlapH > 3) {
            issues.push({
              type: 'SVG_TEXT_OVERLAP',
              detail: `"${a.text}" ↔ "${b.text}" (${Math.round(overlapW)}×${Math.round(overlapH)}px)`,
            });
          }
        }
      }

      // 1c. <text> hemen önceki kardeş pill/kutu <rect> sınırından taşıyor mu?
      for (const item of texts) {
        const prev = item.el.previousElementSibling;
        if (!prev || prev.tagName.toLowerCase() !== 'rect') continue;
        const rRect = prev.getBoundingClientRect();
        if (rRect.width < 20 || rRect.height < 14) continue;
        // Metnin dikey merkezi bu rect'in içindeyse bu rect metnin arka plan kutusudur
        const midY = (item.rect.top + item.rect.bottom) / 2;
        const midX = (item.rect.left + item.rect.right) / 2;
        const verticallyInside = midY >= rRect.top - 2 && midY <= rRect.bottom + 2;
        const horizontallyNear = midX >= rRect.left - 10 && midX <= rRect.right + 10;
        if (verticallyInside && horizontallyNear) {
          const leftOverflow = rRect.left - item.rect.left;
          const rightOverflow = item.rect.right - rRect.right;
          if (leftOverflow > 4 || rightOverflow > 4) {
            issues.push({
              type: 'SVG_RECT_OVERFLOW',
              detail: `"${item.text}" arka plan kutusundan taşıyor (sol:${Math.round(Math.max(0, leftOverflow))}px, sağ:${Math.round(Math.max(0, rightOverflow))}px)`,
            });
          }
        }
      }
    }

    // 2. HTML başlık ↔ sağ üst bölüm rozeti çakışması
    const stage = document.getElementById('stage-root');
    if (stage) {
      const headings = Array.from(stage.querySelectorAll('h1, h2, h3'));
      const pills = Array.from(stage.querySelectorAll('div')).filter((d) => {
        const cls = typeof d.className === 'string' ? d.className : '';
        return cls.includes('z-20') && cls.includes('absolute') && (d.textContent || '').includes('Bölüm');
      });
      for (const h of headings) {
        const hr = h.getBoundingClientRect();
        if (hr.width < 10 || hr.height < 8) continue;
        for (const p of pills) {
          const pr = p.getBoundingClientRect();
          const ow = Math.min(hr.right, pr.right) - Math.max(hr.left, pr.left);
          const oh = Math.min(hr.bottom, pr.bottom) - Math.max(hr.top, pr.top);
          if (ow > 2 && oh > 2) {
            issues.push({
              type: 'HEADER_BADGE_OVERLAP',
              detail: `Başlık "${(h.textContent || '').trim().slice(0, 32)}" ↔ Bölüm rozeti (${Math.round(ow)}×${Math.round(oh)}px)`,
            });
          }
        }
      }
    }

    return issues;
  });
}

async function main() {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf('--slug');
  const positionalSlug = args.find((a) => !a.startsWith('--'));
  const filterSlug = slugIdx >= 0 ? args[slugIdx + 1] : positionalSlug && !args.includes('--all') ? positionalSlug : null;
  const saveScreenshots = args.includes('--screenshots');

  const entries = filterSlug
    ? NEW_VIDEO_REGISTRY.filter((e) => e.slug === filterSlug)
    : NEW_VIDEO_REGISTRY;

  if (entries.length === 0) {
    console.error(`Video bulunamadı: ${filterSlug ?? '(boş kayıt)'}`);
    process.exit(1);
  }

  const builtCss = loadBuiltCss();
  const executablePath = findChromeExecutable();
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  let totalIssues = 0;
  let totalScenes = 0;

  try {
    const page = await browser.newPage();

    for (const entry of entries) {
      const def = await entry.load();
      const samples = collectUniqueSceneSamples(def);
      const videoIssues: { scene: string; viewport: string; issue: QaIssue }[] = [];
      const outDir = path.resolve(process.cwd(), '.cache', 'video-qa', entry.slug);
      if (saveScreenshots) fs.mkdirSync(outDir, { recursive: true });

      for (const sample of samples) {
        totalScenes++;
        const frame = buildFrameContext(def, sample);
        const markup = renderToStaticMarkup(React.createElement(def.SceneComponent, frame));
        const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8" />
<style>${FALLBACK_UTILITY_CSS}\n${builtCss}</style>
</head>
<body style="margin:0;background:#0f172a;display:flex;align-items:center;justify-content:center;width:100vw;height:100vh;overflow:hidden;">
  <div id="stage-root" style="width:100vw;height:100vh;position:relative;overflow:hidden;">
    ${markup}
  </div>
</body>
</html>`;

        // Masaüstü 1280x720
        await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
        await page.setContent(html, { waitUntil: 'domcontentloaded' });
        const desktopIssues = await inspectCurrentScene(page);
        for (const issue of desktopIssues) {
          videoIssues.push({ scene: sample.key, viewport: '1280x720', issue });
        }
        if (saveScreenshots) {
          await page.screenshot({ path: path.join(outDir, `${sample.key}.png`) as `${string}.png` });
        }

        // Mobil 16:9 oynatıcı çerçevesi (~360x202)
        await page.setViewport({ width: 360, height: 202, deviceScaleFactor: 2 });
        const mobileIssues = await inspectCurrentScene(page);
        for (const issue of mobileIssues) {
          if (issue.type === 'HEADER_BADGE_OVERLAP') {
            videoIssues.push({ scene: sample.key, viewport: '360x202-mobile', issue });
          }
        }
      }

      totalIssues += videoIssues.length;
      const badge = videoIssues.length === 0 ? 'OK' : 'FAIL';
      console.log(
        `[${badge}] ${entry.slug} — ${samples.length} benzersiz sahne tarandı, ${videoIssues.length} çakışma/taşma`,
      );
      for (const item of videoIssues) {
        console.log(`  - [${item.viewport}] ${item.scene} (${item.issue.type}): ${item.issue.detail}`);
      }
    }
  } finally {
    await browser.close();
  }

  console.log(`\nGenel Özet: ${entries.length} video, ${totalScenes} sahne tarandı, ${totalIssues} çakışma/taşma.`);
  if (totalIssues > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('[QA-SCENES] Hata:', err);
  process.exit(1);
});
