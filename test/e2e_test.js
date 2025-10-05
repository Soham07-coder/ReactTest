const { Builder, By, until } = require('selenium-webdriver');
const { assert } = require('chai');

describe('React App E2E Test', function() {
    this.timeout(20000); // Set a longer timeout for tests

    let driver;

    // eslint-disable-next-line no-undef
    before(async function() {
        // Use Builder to initialize the driver (it finds chromedriver.exe locally)
        driver = await new Builder().forBrowser('chrome').build();
        // Start the React app (this assumes the app is running on port 3000)
        await driver.get('http://localhost:3000');
    });

    it('should display the app title or learn link', async function() {
        // Wait up to 10 seconds for the element to appear
        const linkElement = await driver.wait(
            until.elementLocated(By.className('App-link')), 
            10000
        );
        const text = await linkElement.getText();
        
        // Check if the expected React starter text is present
        assert.include(text, 'Learn React', 'App link text is correct');
    });

    // eslint-disable-next-line no-undef
    after(async function() {
        await driver.quit();
    });
});