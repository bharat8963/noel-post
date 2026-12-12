import { test, expect } from '@playwright/test';

test('create, copy, open envelope, social preview', async ({ page, context, request }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByRole('button', { name: 'Create card' }).click();
  await expect(page.getByText('Add the recipient’s name.')).toBeVisible();
  await page.getByLabel('Their name').fill('Asha');
  await page.getByLabel('Your name').fill('Ravi');
  await page.getByText('Velvet').click();
  await expect(page.getByRole('article')).toContainText('Dear Asha');
  await page.getByRole('button', { name: 'Create card' }).click();
  const url = await page.getByLabel('Card link').inputValue();
  await page.getByRole('button', { name: 'Copy link' }).click();
  await expect(page.getByText('Link copied')).toBeVisible();
  await page.goto(url);
  await page.getByRole('button', { name: 'Open your envelope' }).click();
  await expect(page.getByRole('article')).toContainText('With love, Ravi');
  const og = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect((await request.get(og!)).headers()['content-type']).toContain('image/png');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('save failure shows an error', async ({ page }) => {
  await page.route('**/api/cards', (r) => r.abort());
  await page.goto('/');
  await page.getByLabel('Their name').fill('A');
  await page.getByLabel('Your name').fill('B');
  await page.getByRole('button', { name: 'Create card' }).click();
  await expect(page.getByText('No connection')).toBeVisible();
});

test('unknown card and bad input are rejected', async ({ page, request }) => {
  await page.goto('/c/doesnotexist');
  await expect(page.getByText('No card at this address')).toBeVisible();
  expect((await request.post('/api/cards', { data: { to: 'x' } })).status()).toBe(400);
});
