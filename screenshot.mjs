require('puppeteer').launch().then(async browser => {
    const page = await browser.newPage();
    await page.goto('http://127.0.0.1:9000');
    await page.screenshot({ path: './assets/cv.png', fullPage: true });
    await browser.close();
});
