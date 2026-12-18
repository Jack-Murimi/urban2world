import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { TOUR_EXPERIENCES } from '../../src/data/tours';
import { gotoReady } from './helpers';

const routes = [
  '/',
  '/tours',
  '/about',
  '/contact',
  ...TOUR_EXPERIENCES.map((tour) => `/tours/${tour.slug}`),
];

test('all public routes render without duplicate IDs', async ({ page }) => {
  for (const route of routes) {
    const response = await gotoReady(page, route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('h1')).toBeVisible();

    const duplicateIds = await page.evaluate(() => {
      const ids = Array.from(document.querySelectorAll('[id]')).map(
        (element) => element.id
      );
      return ids.filter((id, index) => ids.indexOf(id) !== index);
    });
    expect(duplicateIds, route).toEqual([]);
  }
});

for (const route of routes) {
  test(`axe WCAG scan: ${route}`, async ({ page }) => {
    await gotoReady(page, route);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}

test('non-production origins emit noindex and disallow-all rules', async ({
  page,
}) => {
  const robotsResponse = await page.goto('/robots.txt');
  expect(robotsResponse?.status()).toBe(200);
  expect(await robotsResponse?.text()).toContain('Disallow: /');

  await gotoReady(page, '/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    /noindex/
  );
});

test('axe WCAG scan: open booking modal', async ({ page }) => {
  await gotoReady(page, '/');
  await page.getByRole('button', { name: 'Plan Your Walk', exact: true }).click();
  await expect(
    page.getByRole('dialog', { name: 'Plan Your Nairobi Walk' })
  ).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  expect(results.violations).toEqual([]);
});
