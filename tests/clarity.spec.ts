import { expect, test, type Page } from '@playwright/test';

const clarityTag = 'https://www.clarity.ms/tag/zpx4aozsje';
const consentNotice = (page: Page) => page.getByRole('complementary', { name: 'Analytische cookies' });
const settings = (page: Page) => page.getByRole('button', { name: 'Cookie-instellingen' });
const tag = (page: Page) => page.locator(`script[src="${clarityTag}"]`);
const lastConsent = (page: Page) => page.evaluate(() => sessionStorage.getItem('test-clarity-consent'));
const consentSignal = (choice: 'granted' | 'denied') =>
  JSON.stringify(['consentv2', { ad_Storage: 'denied', analytics_Storage: choice }]);

test('Clarity loads only with consent and stops across tabs when it is withdrawn', async ({ context, page }) => {
  const requests: string[] = [];
  await context.route(/^https:\/\/(?:[^/]+\.)?clarity\.ms\//, async (route) => {
    const url = route.request().url();
    requests.push(url);
    if (url !== clarityTag) {
      await route.abort();
      return;
    }
    await route.fulfill({
      contentType: 'text/javascript',
      body: `
        const pending = window.clarity.q;
        window.clarity = (...args) => sessionStorage.setItem('test-clarity-consent', JSON.stringify(args));
        pending.forEach(args => window.clarity(...args));
      `,
    });
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(consentNotice(page)).toBeVisible();
  await expect(page.locator('#boekingsformulier')).toHaveAttribute('data-clarity-mask', 'True');
  await expect(tag(page)).toHaveCount(0);
  await consentNotice(page).getByRole('button', { name: 'Weigeren' }).click();
  await page.goto('/gitaarles/');
  await expect(settings(page)).toBeVisible();
  await expect(consentNotice(page)).toBeHidden();
  await expect(page.locator('#kennismakingsformulier')).toHaveAttribute('data-clarity-mask', 'True');
  expect(requests).toEqual([]);

  await settings(page).click();
  await expect(consentNotice(page).getByRole('button', { name: 'Weigeren' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(consentNotice(page)).toBeHidden();
  await expect(settings(page)).toBeFocused();
  await settings(page).click();
  await consentNotice(page).getByRole('button', { name: 'Toestaan' }).click();
  await expect.poll(() => lastConsent(page)).toBe(consentSignal('granted'));

  const secondTab = await context.newPage();
  await secondTab.goto('/privacy/');
  await expect.poll(() => lastConsent(secondTab)).toBe(consentSignal('granted'));
  await expect(consentNotice(secondTab)).toBeHidden();

  await settings(page).click();
  await consentNotice(page).getByRole('button', { name: 'Weigeren' }).click();
  await expect.poll(() => lastConsent(page)).toBe(consentSignal('denied'));
  await expect.poll(() => lastConsent(secondTab)).toBe(consentSignal('denied'));
  for (const tab of [page, secondTab]) {
    await expect(settings(tab)).toBeVisible();
    await expect(consentNotice(tab)).toBeHidden();
    await expect(tag(tab)).toHaveCount(0);
  }
  expect(requests).toEqual([clarityTag, clarityTag]);
});
