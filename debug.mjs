import puppeteer from 'puppeteer';

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  page.on('console', msg => console.log('BROWSER CONSOLE LOC:', msg.location(), 'MSG:', msg.text()));
  page.on('pageerror', error => console.error('BROWSER PAGE ERROR:', error.message));
  page.on('requestfailed', request => console.error('REQUEST FAILED:', request.url(), request.failure().errorText));

  console.log('Navigating to http://localhost:5173 ...');
  try {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0', timeout: 10000 });
  } catch (e) {
    console.log('Navigation finished (or timed out)');
  }
  await page.screenshot({ path: 'scratch.png' });
  console.log('Screenshot saved as scratch.png');
  
  await browser.close();
})();
