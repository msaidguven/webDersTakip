import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const candidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];
const executablePath = candidates.find((p) => fs.existsSync(p));
if (!executablePath) {
  throw new Error('No Chrome/Edge executable found for browser QC.');
}

const url = process.env.PREVIEW_URL || 'http://localhost:3000/tutulmalar/izle';
const outScreenshot = path.join(process.cwd(), 'out/eclipse-stills/preview-qc.png');
fs.mkdirSync(path.dirname(outScreenshot), { recursive: true });

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--autoplay-policy=no-user-gesture-required'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 1000 });

const consoleErrors = [];
const pageErrors = [];
const httpErrors = [];
const mediaAborts = [];

page.on('console', (msg) => {
  if (msg.type() === 'error') {
    consoleErrors.push(msg.text());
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
  if (errText === 'net::ERR_ABORTED' && req.url().endsWith('.wav')) {
    mediaAborts.push(`${req.url()} (${errText})`);
  } else {
    httpErrors.push(`FAILED ${req.url()} (${errText})`);
  }
});

await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
await page.waitForSelector('button[aria-label="Oynat"]', { timeout: 20000 });

const audioChecks = await page.evaluate(async () => {
  const results = [];
  for (let i = 1; i <= 10; i++) {
    const id = `sahne-${String(i).padStart(2, '0')}`;
    const res = await fetch(`/studio/audio/projects/eclipse-topic/${id}.wav`, { method: 'HEAD' });
    results.push({ id, status: res.status });
  }
  return results;
});

const initialText = await page.evaluate(() => document.body.innerText);
const playBtn = await page.$('button[aria-label="Oynat"]');
await playBtn.click();
await new Promise((r) => setTimeout(r, 3500));

await page.screenshot({ path: outScreenshot, fullPage: false });
const afterText = await page.evaluate(() => document.body.innerText);

const timeMatchBefore = initialText.match(/\b\d{2}:\d{2}\s*\/\s*\d{2}:\d{2}/);
const timeMatchAfter = afterText.match(/\b\d{2}:\d{2}\s*\/\s*\d{2}:\d{2}/);
const pctMatchAfter = afterText.match(/%(\d+)\s+izlendi/);

await browser.close();

const allAudioOk = audioChecks.every((a) => a.status === 200);
const timeAdvanced = Boolean(timeMatchAfter && timeMatchBefore && timeMatchAfter[0] !== timeMatchBefore[0]) || Boolean(pctMatchAfter && Number(pctMatchAfter[1]) > 0);

console.log(JSON.stringify({
  url,
  timeBefore: timeMatchBefore?.[0] || null,
  timeAfter: timeMatchAfter?.[0] || null,
  pctAfter: pctMatchAfter?.[0] || null,
  timeAdvanced,
  allAudioOk,
  audioChecks,
  consoleErrors,
  pageErrors,
  httpErrors,
  mediaAborts,
  screenshot: outScreenshot,
}, null, 2));

if (consoleErrors.length > 0 || pageErrors.length > 0 || httpErrors.length > 0 || !allAudioOk || !timeAdvanced) {
  process.exitCode = 1;
}
