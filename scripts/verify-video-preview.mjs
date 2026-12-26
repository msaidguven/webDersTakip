import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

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

function parseArgs(argv) {
  const args = {
    slug: '',
    url: '',
    baseUrl: 'http://localhost:3000',
    outDir: '',
    maxScenes: 40,
    settleMs: 350,
    noScreenshots: false,
    checkPlay: true,
    viewportWidth: 1280,
    viewportHeight: 800,
    timeoutMs: 60000,
  };

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--url' && argv[i + 1]) {
      args.url = argv[++i];
    } else if (token === '--base' && argv[i + 1]) {
      args.baseUrl = argv[++i].replace(/\/+$/, '');
    } else if (token === '--out' && argv[i + 1]) {
      args.outDir = argv[++i];
    } else if (token === '--scenes' && argv[i + 1]) {
      args.maxScenes = Math.max(1, Number(argv[++i]) || 1);
    } else if (token === '--settle' && argv[i + 1]) {
      args.settleMs = Math.max(0, Number(argv[++i]) || 0);
    } else if (token === '--viewport' && argv[i + 1]) {
      const [w, h] = argv[++i].split('x').map(Number);
      if (w > 0 && h > 0) {
        args.viewportWidth = w;
        args.viewportHeight = h;
      }
    } else if (token === '--no-screenshots') {
      args.noScreenshots = true;
    } else if (token === '--no-play') {
      args.checkPlay = false;
    } else if (token === '--help' || token === '-h') {
      args.help = true;
    } else if (!token.startsWith('--') && !args.slug) {
      args.slug = token;
    }
  }

  return args;
}

function findExecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const found = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
  if (!found) {
    throw new Error(
      'Chrome/Edge bulunamadi. CHROME_PATH ortam degiskeni ile yolu belirtebilirsiniz.',
    );
  }
  return found;
}

function printUsage() {
  console.log(`
Kullanim:
  npm run verify:video -- <slug> [secenekler]
  node scripts/verify-video-preview.mjs --url http://localhost:3000/video-onizleme/<slug>

Secenekler:
  --url <tam-url>       Dogrudan kontrol edilecek URL
  --base <origin>       Varsayilan: http://localhost:3000
  --out <klasor>        Ekran goruntuleri klasoru (varsayilan: out/video-preview-qc/<slug>)
  --scenes <sayi>       En fazla gezilecek sahne sayisi (varsayilan: 40)
  --settle <ms>         Sahne gecisi sonrasi bekleme ms (varsayilan: 350)
  --viewport <GxY>      Orn: 1280x800 (varsayilan)
  --no-screenshots      Ekran goruntusu kaydetme
  --no-play             Oynat / sure ilerleme testini atla
`);
}

async function inspectCurrentScene(page) {
  return page.evaluate(() => {
    const horizontalOverflow =
      document.documentElement.scrollWidth > window.innerWidth + 1;
    const bodyText = document.body.innerText || '';
    const hasAppError =
      bodyText.includes('Application error') ||
      bodyText.includes('__next_error__') ||
      bodyText.includes('This page could not be found');

    const timeMatch = bodyText.match(/\b\d{2}:\d{2}\s*\/\s*\d{2}:\d{2}\b/);
    const activeHeading =
      document.querySelector('h1, h2')?.textContent?.trim() || '';

    const svgOverflowIssues = [];
    const svgs = Array.from(document.querySelectorAll('svg'));
    for (const svg of svgs) {
      const vb = svg.getAttribute('viewBox');
      if (!vb) continue;
      const parts = vb.trim().split(/[\s,]+/).map(Number);
      if (parts.length !== 4 || parts.some((n) => !Number.isFinite(n))) continue;
      const [vx, vy, vw, vh] = parts;
      if (vw < 400 || vh < 200) continue; // kucuk ikonlari atla

      const svgRect = svg.getBoundingClientRect();
      if (svgRect.width < 200 || svgRect.height < 100) continue; // thumbnail ve kucuk ikonlari atla

      const texts = Array.from(svg.querySelectorAll('text'));
      for (const el of texts) {
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
          continue;
        }
        try {
          const box = el.getBoundingClientRect();
          if (box.width === 0 || box.height === 0) continue;
          const margin = 8;
          if (
            box.left < svgRect.left - margin ||
            box.top < svgRect.top - margin ||
            box.right > svgRect.right + margin ||
            box.bottom > svgRect.bottom + margin
          ) {
            svgOverflowIssues.push({
              text: (el.textContent || '').trim().slice(0, 50),
              box: {
                x: Math.round(box.left - svgRect.left),
                y: Math.round(box.top - svgRect.top),
                w: Math.round(box.width),
                h: Math.round(box.height),
              },
              viewBox: [vx, vy, vw, vh],
            });
          }
        } catch {
          // bazi gizli SVG dugumleri olcum hatasi verebilir
        }
      }
    }

    const captionOverlapIssues = [];
    const captionEl = document.querySelector('[data-stage-caption="true"]');
    if (captionEl) {
      const cRect = captionEl.getBoundingClientRect();
      const stageRoot = captionEl.parentElement;
      if (stageRoot && cRect.width > 0 && cRect.height > 0) {
        const cards = Array.from(
          stageRoot.querySelectorAll('.rounded-2xl, .rounded-xl'),
        );
        for (const card of cards) {
          if (card === captionEl || card.contains(captionEl) || captionEl.contains(card)) {
            continue;
          }
          const style = window.getComputedStyle(card);
          if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
            continue;
          }
          const r = card.getBoundingClientRect();
          if (r.width < 80 || r.height < 60) continue;
          const intersects =
            r.left < cRect.right - 2 &&
            r.right > cRect.left + 2 &&
            r.top < cRect.bottom - 2 &&
            r.bottom > cRect.top + 2;
          if (intersects) {
            captionOverlapIssues.push({
              captionText: (captionEl.textContent || '').trim().slice(0, 60),
              cardText: (card.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
              cardBottom: Math.round(r.bottom),
              captionTop: Math.round(cRect.top),
            });
          }
        }
      }
    }

    const brokenImages = [];
    for (const img of Array.from(document.querySelectorAll('img'))) {
      const style = window.getComputedStyle(img);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      if (!img.complete || img.naturalWidth === 0) {
        brokenImages.push(img.getAttribute('src') || 'unknown-img');
      }
    }

    const clippedOverflowIssues = [];
    const activeStageHost = Array.from(document.querySelectorAll('[role="img"]')).find(
      (el) => el.getBoundingClientRect().width >= 400,
    );
    const activeStageCanvas = activeStageHost?.firstElementChild || activeStageHost;
    if (activeStageCanvas) {
      const overflowEls = Array.from(activeStageCanvas.querySelectorAll('*'));
      for (const el of overflowEls) {
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
          continue;
        }
        const ovY = style.overflowY;
        if (ovY !== 'hidden' && ovY !== 'clip') continue;
        // Tekil gorsel cerceveleri (metinsiz ve sadece img/svg veya overlay cizgisi iceren) haric tut
        const hasOnlyMedia =
          (el.children.length === 1 &&
            (el.firstElementChild?.tagName === 'IMG' || el.firstElementChild?.tagName === 'SVG')) ||
          (Boolean(el.querySelector('img')) && (el.innerText || '').trim() === '');
        if (hasOnlyMedia) continue;
        if (el.clientHeight < 40) continue;
        if (el.scrollHeight > el.clientHeight + 3) {
          // Yalnizca gorunur ve normal akista (position !== 'absolute') olan veya gercekten kesilen cocuklari kontrol et;
          // gizli CueReveal (opacity: 0) ve absolute arka plan gorsel zoom'larini (scale) ele.
          const elRect = el.getBoundingClientRect();
          const hasVisibleOverflowChild = Array.from(el.children).some((child) => {
            const cs = window.getComputedStyle(child);
            if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) {
              return false;
            }
            if (cs.position === 'absolute' && (child.tagName === 'IMG' || child.querySelector('img'))) {
              return false;
            }
            const cr = child.getBoundingClientRect();
            return cr.bottom > elRect.bottom + 3;
          });
          if (!hasVisibleOverflowChild) {
            continue;
          }
          clippedOverflowIssues.push({
            tag: el.tagName.toLowerCase(),
            className: (typeof el.className === 'string' ? el.className : '').slice(0, 80),
            clientHeight: el.clientHeight,
            scrollHeight: el.scrollHeight,
            overflowPx: el.scrollHeight - el.clientHeight,
            textSample: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 70),
          });
        }
      }
    }

    return {
      horizontalOverflow,
      hasAppError,
      timeText: timeMatch ? timeMatch[0] : null,
      activeHeading,
      svgOverflowIssues: svgOverflowIssues.slice(0, 10),
      captionOverlapIssues: captionOverlapIssues.slice(0, 5),
      brokenImages: brokenImages.slice(0, 5),
      clippedOverflowIssues: clippedOverflowIssues.slice(0, 8),
      nextDisabled: Boolean(
        document.querySelector('button[title="Sonraki sahne"]')?.disabled,
      ),
    };
  });
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || (!args.slug && !args.url)) {
    printUsage();
    process.exit(args.help ? 0 : 1);
  }

  const targetUrl = args.url || `${args.baseUrl}/video-onizleme/${args.slug}`;
  const safeName =
    args.slug ||
    targetUrl
      .replace(/^https?:\/\//i, '')
      .replace(/[^a-z0-9-_]+/gi, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80);
  const outDir =
    args.outDir || path.join(process.cwd(), 'out', 'video-preview-qc', safeName);
  if (!args.noScreenshots) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const executablePath = findExecutable();
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--autoplay-policy=no-user-gesture-required',
    ],
  });

  const consoleErrors = [];
  const hydrationIssues = [];
  const pageErrors = [];
  const httpErrors = [];
  const mediaAborts = [];
  const sceneReports = [];
  let playCheck = null;
  let chapterCount = null;

  try {
    const page = await browser.newPage();
    await page.setViewport({
      width: args.viewportWidth,
      height: args.viewportHeight,
    });

    page.on('console', (msg) => {
      const text = msg.text();
      if (/hydration|did not match|server rendered html/i.test(text)) {
        hydrationIssues.push(text);
      }
      if (msg.type() === 'error') {
        consoleErrors.push(text);
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(String(err));
    });
    page.on('response', (res) => {
      if (res.status() >= 400) {
        httpErrors.push(`${res.status()} ${res.url()}`);
      }
    });
    page.on('requestfailed', (req) => {
      const errText = req.failure()?.errorText || 'unknown';
      const url = req.url();
      if (
        errText === 'net::ERR_ABORTED' &&
        (/\.(mp3|wav|m4a|ogg)(\?|$)/i.test(url) || url.includes('/api/video-preview/tts'))
      ) {
        mediaAborts.push(`${url} (${errText})`);
      } else {
        httpErrors.push(`FAILED ${url} (${errText})`);
      }
    });

    await page.goto(targetUrl, {
      waitUntil: 'networkidle2',
      timeout: args.timeoutMs,
    });

    await page
      .waitForSelector('button[title="Sonraki sahne"], button[title="Oynat (Space)"]', {
        timeout: 20000,
      })
      .catch(() => null);
    await new Promise((r) => setTimeout(r, args.settleMs));

    chapterCount = await page.evaluate(() => {
      const list = document.querySelector('[aria-label="Video bölümleri"]');
      if (!list) return null;
      return list.querySelectorAll('button').length;
    });

    if (args.checkPlay) {
      const playBtn = await page.$('button[title="Oynat (Space)"]');
      if (playBtn) {
        const before = await page.evaluate(
          () => document.body.innerText.match(/\b\d{2}:\d{2}\s*\/\s*\d{2}:\d{2}\b/)?.[0] || null,
        );
        await playBtn.click();
        await new Promise((r) => setTimeout(r, 2200));
        const after = await page.evaluate(
          () => document.body.innerText.match(/\b\d{2}:\d{2}\s*\/\s*\d{2}:\d{2}\b/)?.[0] || null,
        );
        const pauseBtn = await page.$('button[title="Durdur (Space)"]');
        if (pauseBtn) {
          await pauseBtn.click();
        }
        playCheck = {
          tested: true,
          before,
          after,
          timeAdvanced: Boolean(before && after && before !== after),
        };
      } else {
        playCheck = { tested: false, reason: 'Oynat butonu bulunamadi' };
      }
    }

    // Ilk sahneye don (play testi sirasinda ileri gittiyse)
    const prevBtn = await page.$('button[title="Önceki sahne"]');
    if (prevBtn) {
      for (let i = 0; i < 5; i++) {
        const disabled = await page.evaluate(() =>
          Boolean(document.querySelector('button[title="Önceki sahne"]')?.disabled),
        );
        if (disabled) break;
        await prevBtn.click();
        await new Promise((r) => setTimeout(r, 120));
      }
    }

    for (let idx = 0; idx < args.maxScenes; idx++) {
      await new Promise((r) => setTimeout(r, args.settleMs));
      await page
        .waitForFunction(
          () =>
            Array.from(document.querySelectorAll('img')).every((img) => {
              const s = window.getComputedStyle(img);
              if (s.display === 'none' || s.visibility === 'hidden') return true;
              return img.complete;
            }),
          { timeout: 3000 },
        )
        .catch(() => null);
      const report = await inspectCurrentScene(page);
      const screenshotPath = args.noScreenshots
        ? null
        : path.join(outDir, `scene-${String(idx).padStart(2, '0')}.png`);
      if (screenshotPath) {
        await page.screenshot({ path: screenshotPath, fullPage: false });
      }
      sceneReports.push({
        index: idx,
        ...report,
        screenshot: screenshotPath
          ? path.relative(process.cwd(), screenshotPath)
          : null,
      });

      if (report.nextDisabled) break;
      const nextBtn = await page.$('button[title="Sonraki sahne"]');
      if (!nextBtn) break;
      await nextBtn.click();
    }
  } finally {
    await browser.close();
  }

  const appErrorScenes = sceneReports.filter((s) => s.hasAppError).length;
  const horizontalOverflowScenes = sceneReports.filter((s) => s.horizontalOverflow).length;
  const svgOverflowScenes = sceneReports.filter((s) => s.svgOverflowIssues.length > 0).length;
  const captionOverlapScenes = sceneReports.filter((s) => s.captionOverlapIssues?.length > 0).length;
  const brokenImageScenes = sceneReports.filter((s) => s.brokenImages?.length > 0).length;
  const clippedOverflowScenes = sceneReports.filter((s) => s.clippedOverflowIssues?.length > 0).length;

  const summary = {
    url: targetUrl,
    viewport: `${args.viewportWidth}x${args.viewportHeight}`,
    chapterCount,
    scenesChecked: sceneReports.length,
    outDir: args.noScreenshots ? null : path.relative(process.cwd(), outDir),
    playCheck,
    counts: {
      consoleErrors: consoleErrors.length,
      hydrationIssues: hydrationIssues.length,
      pageErrors: pageErrors.length,
      httpErrors: httpErrors.length,
      mediaAborts: mediaAborts.length,
      appErrorScenes,
      horizontalOverflowScenes,
      svgOverflowScenes,
      captionOverlapScenes,
      brokenImageScenes,
      clippedOverflowScenes,
    },
    consoleErrors,
    hydrationIssues,
    pageErrors,
    httpErrors,
    svgOverflowSamples: sceneReports
      .filter((s) => s.svgOverflowIssues.length > 0)
      .map((s) => ({ index: s.index, issues: s.svgOverflowIssues })),
    captionOverlapSamples: sceneReports
      .filter((s) => s.captionOverlapIssues?.length > 0)
      .map((s) => ({ index: s.index, issues: s.captionOverlapIssues })),
    brokenImageSamples: sceneReports
      .filter((s) => s.brokenImages?.length > 0)
      .map((s) => ({ index: s.index, images: s.brokenImages })),
    clippedOverflowSamples: sceneReports
      .filter((s) => s.clippedOverflowIssues?.length > 0)
      .map((s) => ({ index: s.index, issues: s.clippedOverflowIssues })),
  };

  console.log(JSON.stringify(summary, null, 2));

  const failed =
    consoleErrors.length > 0 ||
    hydrationIssues.length > 0 ||
    pageErrors.length > 0 ||
    httpErrors.length > 0 ||
    appErrorScenes > 0 ||
    captionOverlapScenes > 0 ||
    brokenImageScenes > 0 ||
    clippedOverflowScenes > 0;

  if (failed) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
