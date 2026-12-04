
const { test, expect } = require('@playwright/test');

test('TC01 - Website title verification', async ({ page }) => {

    await page.goto('/');

    await expect(page).toHaveTitle(
        'TravelTest - UI Regression Demo'
    );
});

test('TC02 - Verify destination cards', async ({ page }) => {

    await page.goto('/');

    await expect(page.locator('.card')).toHaveCount(4);

    await expect(
        page.getByRole('heading', { name: 'Paris', exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('heading', { name: 'Tokyo', exact: true })
    ).toBeVisible();

    await expect(
        page.getByRole('heading', { name: 'Dubai', exact: true })
    ).toBeVisible();
});

test('TC03 - Verify destination search', async ({ page }) => {

    await page.goto('/');

    await page.getByRole('textbox', {
        name: 'Search destinations'
    }).fill('Paris');

    await expect(
        page.locator('[data-name="Paris"]')
    ).toBeVisible();

    await expect(
        page.locator('[data-name="Tokyo"]')
    ).toBeHidden();

    await expect(
        page.locator('[data-name="Dubai"]')
    ).toBeHidden();
});

test('TC04 - Verify booking functionality', async ({ page }) => {

    await page.goto('/');

    await page.getByRole('button', {
        name: 'Book Now'
    }).first().click();

    await expect(page.getByRole('status')).toHaveText(
        'Booking confirmed for Paris!'
    );

    await expect(page.getByRole('status')).toBeVisible();
});
