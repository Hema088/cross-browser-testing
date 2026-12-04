const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',

    timeout: 30000,

    fullyParallel: true,

    reporter: [
        ['list'],
        ['allure-playwright', {
            resultsDir: 'allure-results'
        }]
    ],

    use: {
        baseURL: 'http://127.0.0.1:4173',
        headless: true,
        screenshot: 'only-on-failure'
    },

    projects: [
        {
            name: 'Chromium',
            use: { browserName: 'chromium' }
        },
        {
            name: 'Firefox',
            use: { browserName: 'firefox' }
        },
        {
            name: 'WebKit',
            use: { browserName: 'webkit' }
        }
    ],

    webServer: {
        command: 'python3 -m http.server 4173 --directory app',
        url: 'http://127.0.0.1:4173',
        reuseExistingServer: true
    }
});

