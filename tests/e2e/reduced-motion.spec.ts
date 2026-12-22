import { expect, test } from '@playwright/test';
import { gotoReady } from './helpers';

test('reveal content becomes visible with and without reduced motion', async ({
  page,
}) => {
  for (const reducedMotion of ['reduce', 'no-preference'] as const) {
    await page.emulateMedia({ reducedMotion });
    await gotoReady(page, '/');

    const headings = page.locator('main > section h2');
    for (let index = 0; index < (await headings.count()); index += 1) {
      const heading = headings.nth(index);
      await heading.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          heading.evaluate((element) => {
            let opacity = 1;
            for (
              let current: Element | null = element;
              current;
              current = current.parentElement
            ) {
              const style = getComputedStyle(current);
              if (style.display === 'none' || style.visibility === 'hidden') {
                return 0;
              }
              opacity *= Number(style.opacity);
            }
            return opacity;
          })
        )
        .toBe(1);
    }
  }
});

test('safari catalog filtering works cleanly under reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await gotoReady(page, '/safaris');

  const catalog = page.locator('#browse-safaris');
  await catalog.getByRole('button', { name: /South Africa/ }).click();
  await expect(
    catalog.getByText('6 Days South Africa: Cape Town, Whales & Wines')
  ).toBeVisible();
  await expect(
    catalog.getByText('18 Days Kenya: Big Five Spectacle & Beach')
  ).toHaveCount(0);
});
