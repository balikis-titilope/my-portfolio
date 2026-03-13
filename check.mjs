import puppeteer from 'puppeteer';

(async () => {
  console.log('Starting puppeteer...');
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  page.on('pageerror', error => console.log('BROWSER ERROR:', error.message));
  page.on('requestfailed', request => {
    console.log('REQUEST FAILED:', request.url(), request.failure()?.errorText);
  });
  
  await page.goto('http://localhost:5173');
  await new Promise(r => setTimeout(r, 2000));
  await browser.screenshot({path: 'debug.png', fullPage: true});
  await browser.close();
  console.log('Puppeteer check complete.');
})();
