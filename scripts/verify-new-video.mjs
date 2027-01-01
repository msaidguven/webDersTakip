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

function findChromeExecutable() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error('Yerel Chrome/Edge çalıştırılabilir dosyası bulunamadı.');
}

function parseArgs(argv) {
  const args = {
    slug: '',
    baseUrl: 'http://localhost:3000',
    outDir: '',
    timeoutMs: 45000,
  };
  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok === '--base' && argv[i + 1]) {
      args.baseUrl = argv[++i].replace(/\/+$/, '');
    } else if (tok === '--out' && argv[i + 1]) {
      args.outDir = argv[++i];
    } else if (tok === '--slug' && argv[i + 1]) {
      args.slug = argv[++i];
    } else if (!tok.startsWith('--') && !args.slug) {
      args.slug = tok;
    }
  }
  return args;
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function dismissCookieBanner(page) {
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const target = buttons.find((b) => /kabul et|yalnızca zorunlu/i.test(b.textContent || ''));
    if (target) target.click();
  });
  await sleep(250);
}

async function scrollPlayerIntoView(page) {
  await page.evaluate(() => {
    const slider = document.querySelector('[role="slider"][aria-label="Video ilerleme çubuğu"]');
    if (slider) slider.scrollIntoView({ block: 'end', behavior: 'instant' });
  });
  await sleep(200);
}

async function seekSliderToRatio(page, ratio) {
  await scrollPlayerIntoView(page);
  const slider = await page.$('[role="slider"][aria-label="Video ilerleme çubuğu"]');
  if (!slider) return false;
  const box = await slider.boundingBox();
  if (!box || box.width <= 0) return false;
  const x = box.x + Math.max(2, Math.min(box.width - 2, box.width * ratio));
  const y = box.y + box.height / 2;
  await page.mouse.click(x, y);
  await sleep(350);
  return true;
}

async function detectSvgTextOverlaps(page) {
  return page.evaluate(() => {
    const svgs = Array.from(document.querySelectorAll('svg')).filter((svg) => {
      if (svg.getAttribute('aria-hidden') === 'true') return false;
      const r = svg.getBoundingClientRect();
      return r.width >= 200 && r.height >= 100;
    });

    const overlaps = [];
    const clips = [];

    for (const svg of svgs) {
      const svgRect = svg.getBoundingClientRect();
      const texts = Array.from(svg.querySelectorAll('text'))
        .map((el) => {
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) < 0.05) {
            return null;
          }
          const raw = (el.textContent || '').trim();
          if (!raw) return null;
          const rect = el.getBoundingClientRect();
          if (rect.width < 1 || rect.height < 1) return null;
          return { text: raw, rect };
        })
        .filter(Boolean);

      for (const item of texts) {
        if (
          item.rect.left < svgRect.left - 3 ||
          item.rect.right > svgRect.right + 3 ||
          item.rect.top < svgRect.top - 3 ||
          item.rect.bottom > svgRect.bottom + 3
        ) {
          clips.push(`"${item.text}" SVG sınırından taşıyor`);
        }
      }

      for (let i = 0; i < texts.length; i++) {
        for (let j = i + 1; j < texts.length; j++) {
          const a = texts[i];
          const b = texts[j];
          const overlapW = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
          const overlapH = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top);
          if (overlapW > 3 && overlapH > 3) {
            overlaps.push(
              `"${a.text}" ↔ "${b.text}" (${Math.round(overlapW)}×${Math.round(overlapH)}px)`,
            );
          }
        }
      }
    }

    return { overlaps, clips };
  });
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.slug) {
    console.error('Kullanım: npm run verify:video:v2 -- <slug> [--base http://localhost:3000]');
    process.exit(1);
  }

  const outDir = path.resolve(
    process.cwd(),
    args.outDir || path.join('.cache', 'video-qa', args.slug),
  );
  fs.mkdirSync(outDir, { recursive: true });

  const url = `${args.baseUrl}/video-onizleme/${encodeURIComponent(args.slug)}`;
  const executablePath = findChromeExecutable();

  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  const consoleErrors = [];
  const pageErrors = [];
  const savedFiles = [];
  const overlapIssues = [];

  try {
    const page = await browser.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(String(err));
    });

    // 1. MASAÜSTÜ KONTROLÜ (1280x720)
    await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
    const res = await page.goto(url, { waitUntil: 'networkidle2', timeout: args.timeoutMs });
    if (!res || res.status() >= 400) {
      throw new Error(`Sayfa yüklenemedi (${res ? res.status() : 'no response'}): ${url}`);
    }

    await page.waitForSelector('[role="slider"][aria-label="Video ilerleme çubuğu"]', {
      timeout: 20000,
    });
    await dismissCookieBanner(page);
    await scrollPlayerIntoView(page);
    await sleep(350);

    const desktopMetrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    }));

    const desktopShots = [
      { name: 'desktop-01-intro.png', ratio: null },
      { name: 'desktop-02-s07.png', ratio: 0.07 },
      { name: 'desktop-03-s14.png', ratio: 0.14 },
      { name: 'desktop-04-s21.png', ratio: 0.21 },
      { name: 'desktop-05-s28.png', ratio: 0.28 },
      { name: 'desktop-06-s35.png', ratio: 0.35 },
      { name: 'desktop-07-s42.png', ratio: 0.42 },
      { name: 'desktop-08-s49.png', ratio: 0.49 },
      { name: 'desktop-09-s56.png', ratio: 0.56 },
      { name: 'desktop-10-s63.png', ratio: 0.63 },
      { name: 'desktop-11-s70.png', ratio: 0.70 },
      { name: 'desktop-12-s77.png', ratio: 0.77 },
      { name: 'desktop-13-s84.png', ratio: 0.84 },
      { name: 'desktop-14-s91.png', ratio: 0.91 },
      { name: 'desktop-15-outro.png', ratio: 0.97 },
    ];

    for (const shot of desktopShots) {
      if (shot.ratio !== null) {
        await seekSliderToRatio(page, shot.ratio);
      }
      const { overlaps, clips } = await detectSvgTextOverlaps(page);
      for (const msg of overlaps) {
        overlapIssues.push(`[${shot.name}] Çakışma: ${msg}`);
      }
      for (const msg of clips) {
        overlapIssues.push(`[${shot.name}] Taşma: ${msg}`);
      }
      const targetPath = path.join(outDir, shot.name);
      await page.screenshot({ path: targetPath, fullPage: false });
      savedFiles.push(targetPath);
    }

    // 2. MOBİL KONTROLÜ (390x844)
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true });
    await seekSliderToRatio(page, 0.0);
    await sleep(350);

    const mobileMetrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    }));

    const mobileShot1 = path.join(outDir, 'mobile-01-intro.png');
    await page.screenshot({ path: mobileShot1, fullPage: false });
    savedFiles.push(mobileShot1);

    await seekSliderToRatio(page, 0.42);
    const mobileShot2 = path.join(outDir, 'mobile-02-mid.png');
    await page.screenshot({ path: mobileShot2, fullPage: false });
    savedFiles.push(mobileShot2);

    console.log(`\n[QA] ${args.slug} — ${url}`);
    console.log(
      `  Masaüstü (1280x720): yatay taşma = ${desktopMetrics.overflowX ? 'VAR!' : 'YOK'} (${desktopMetrics.scrollWidth}px / ${desktopMetrics.innerWidth}px)`,
    );
    console.log(
      `  Mobil    (390x844) : yatay taşma = ${mobileMetrics.overflowX ? 'VAR!' : 'YOK'} (${mobileMetrics.scrollWidth}px / ${mobileMetrics.innerWidth}px)`,
    );
    console.log(
      `  Konsol hatası: ${consoleErrors.length}, Sayfa hatası: ${pageErrors.length}, SVG metin çakışma/taşma: ${overlapIssues.length}`,
    );
    console.log('  Kaydedilen ekran görüntüleri:');
    for (const f of savedFiles) {
      console.log(`   - ${f}`);
    }

    if (overlapIssues.length > 0) {
      console.error('\nSVG Metin Çakışma / Taşma Tespitleri:');
      for (const issue of overlapIssues) console.error(`  - ${issue}`);
      process.exitCode = 1;
    }
    if (consoleErrors.length > 0 || pageErrors.length > 0) {
      console.error('\nHatalar:');
      for (const e of [...consoleErrors, ...pageErrors]) console.error(`  - ${e}`);
      process.exitCode = 1;
    }
    if (desktopMetrics.overflowX || mobileMetrics.overflowX) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('[QA] Doğrulama başarısız:', err.message || err);
  process.exit(1);
});
