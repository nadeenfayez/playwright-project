const { chromium } = require('playwright');


const BASE_URL = 'https://www.wikipedia.org/';
const SEARCH_TERM = 'nabaw';


(async () => {
    let browser;
    let context;

    try {
        // automation
        browser = await chromium.launch({
            headless: false,
            slowMo: 700
        });

        context = await browser.newContext({
            recordVideo: { 'dir': '../../artifacts/videos' }
        });

        const page = await context.newPage();

        await page.goto(BASE_URL);

        const searchBox = page.getByRole('searchbox', { name: 'Search Wikipedia' });

        await searchBox.click();
        await searchBox.fill(SEARCH_TERM);

        await page.getByRole('link', { name: 'Nabawiyya Musa' }).click();
        await page.waitForURL(/Nabawiyya_Musa/);

        await page.getByRole('link', { name: 'Feminist movement', exact: true }).click();
        await page.waitForURL(/Feminist_movement/);

        await page.screenshot({ path: '../../artifacts/screenshots/wiki_screen.png' });

        await page.pdf({ path: '../../artifacts/pdfs/page.pdf', format: 'A4' });
    }
    catch (err) {
        console.error(err);
    }
    finally {
        await context.close();
        await browser.close();
    }
})();