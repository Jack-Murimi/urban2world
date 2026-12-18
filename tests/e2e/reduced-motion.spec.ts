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

test('reduced-motion route selection redraws the canvas and active panel', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await gotoReady(page, '/tours');

  const uhuruTab = page.getByRole('tab', { name: /Uhuru Park/ });
  await uhuruTab.scrollIntoViewIfNeeded();
  const canvas = page.locator('canvas');
  await expect(canvas).toBeVisible();
  await page.waitForTimeout(250);
  const before = await canvas.screenshot();

  await uhuruTab.click();
  await expect(uhuruTab).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText(
    'Uhuru Park Sanctuary'
  );
  await page.waitForTimeout(100);
  const after = await canvas.screenshot();

  expect(before.equals(after)).toBe(false);
});
