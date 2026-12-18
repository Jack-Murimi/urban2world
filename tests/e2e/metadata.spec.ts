import { expect, test } from '@playwright/test';
import { gotoReady } from './helpers';

test('tour Open Graph and Twitter metadata describe the same tour', async ({
  page,
}) => {
  await gotoReady(page, '/tours/nairobi-heritage-walking-tour');

  const openGraphTitle = await page
    .locator('meta[property="og:title"]')
    .getAttribute('content');
  const openGraphDescription = await page
    .locator('meta[property="og:description"]')
    .getAttribute('content');
  const openGraphImage = await page
    .locator('meta[property="og:image"]')
    .getAttribute('content');

  expect(openGraphTitle).toContain('Nairobi Heritage Walking Tour');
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
    await page.locator('meta[property="og:image:alt"]').getAttribute('content') ?? ''
  );
});
