import { expect, test } from '@playwright/test';
import { gotoReady } from './helpers';

test('safari Open Graph and Twitter metadata describe the same itinerary', async ({
  page,
}) => {
  await gotoReady(page, '/safaris/10-days-kenya-complete-safari-package');

  const openGraphTitle = await page
    .locator('meta[property="og:title"]')
    .getAttribute('content');
  const openGraphDescription = await page
    .locator('meta[property="og:description"]')
    .getAttribute('content');
  const openGraphImage = await page
    .locator('meta[property="og:image"]')
    .getAttribute('content');

  expect(openGraphTitle).toContain('10 Days Kenya');
  await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
    'content',
    openGraphTitle ?? ''
  );
  await expect(
    page.locator('meta[name="twitter:description"]')
  ).toHaveAttribute('content', openGraphDescription ?? '');
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    openGraphImage ?? ''
  );
  await expect(page.locator('meta[name="twitter:image:alt"]')).toHaveAttribute(
    'content',
    (await page
      .locator('meta[property="og:image:alt"]')
      .getAttribute('content')) ?? ''
  );
});
