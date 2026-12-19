import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--no-sandbox'],
});
try {
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/6-sinif/fen-bilimleri/gunes-sistemi-ve-tutulmalar/gunes-ve-ay-tutulmalari', { waitUntil: 'domcontentloaded', timeout: 45000 });
  await new Promise((resolve) => setTimeout(resolve, 5000));
  const result = await page.evaluate(() => ({
    title: document.title,
    buttonCount: [...document.querySelectorAll('button')].filter((button) => button.innerText.includes('Video promptunu kopyala')).length,
    applicationError: document.body.innerText.includes('Application error'),
  }));
  console.log(JSON.stringify(result));
  if (result.applicationError || result.buttonCount !== 0) {
    throw new Error('Ziyaretçi konu sayfasında hata oluştu veya öğretmene özel buton görünür oldu.');
  }
} finally {
  await browser.close();
}
