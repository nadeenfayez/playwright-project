const { chromium } = require('playwright');
const path = require('path');


const BASE_URL = 'https://www.wikipedia.org/';
const SEARCH_TERM = 'nabaw';


const videoPath = path.join(__dirname, '../../artifacts/videos');

const screenshotPath = path.join(__dirname, '../../artifacts/screenshots/wiki_screen.png');

const pdfPath = path.join(__dirname, '../../artifacts/pdfs/page.pdf');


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
            recordVideo: { 'dir': videoPath }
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

        await page.screenshot({ path: screenshotPath });

        await page.pdf({ path: pdfPath, format: 'A4' });
    }
    catch (err) {
        console.error(err);
    }
    finally {
        if (context) await context.close();

        if (browser) await browser.close();
    }
})();