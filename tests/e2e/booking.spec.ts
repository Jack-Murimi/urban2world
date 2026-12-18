import { expect, test } from '@playwright/test';
import { gotoReady } from './helpers';

test('booking modal contains focus, closes with Escape, and restores the trigger', async ({
  page,
}) => {
  await gotoReady(page, '/');
  const trigger = page.getByRole('button', {
    name: 'Plan Your Walk',
    exact: true,
  });
  await trigger.click();

  const dialog = page.getByRole('dialog', {
    name: 'Plan Your Nairobi Walk',
  });
  await expect(dialog).toBeVisible();
  await expect(dialog).toBeFocused();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');

  for (let index = 0; index < 20; index += 1) {
    await page.keyboard.press('Tab');
    expect(
      await dialog.evaluate(
        (element) =>
          element.contains(document.activeElement) ||
          document.activeElement === document.body
      )
    ).toBe(true);
  }

  const duplicateIds = await page.evaluate(() => {
    const ids = Array.from(document.querySelectorAll('[id]')).map(
      (element) => element.id
    );
    return ids.filter((id, index) => ids.indexOf(id) !== index);
  });
  expect(duplicateIds).toEqual([]);

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});

test('invalid groups cannot open WhatsApp and valid groups can', async ({
  page,
}) => {
  await gotoReady(page, '/');
  await page.getByRole('button', { name: 'Plan Your Walk', exact: true }).click();
  const dialog = page.getByRole('dialog');
  const decreaseVisitors = dialog.getByRole('button', {
    name: 'Decrease International Visitors count',
  });

  await decreaseVisitors.click();
  await decreaseVisitors.click();

  await expect(dialog.getByText('Select at least one guest.')).toBeVisible();
  await expect(
    dialog.getByRole('button', { name: 'Complete Details to Continue' })
  ).toBeDisabled();
  await expect(
    dialog.getByRole('link', { name: 'Confirm on WhatsApp' })
  ).toHaveCount(0);

  await dialog
    .getByRole('button', { name: 'Increase Kenyan Citizens count' })
    .click();
  const confirmation = dialog.getByRole('link', {
    name: 'Confirm on WhatsApp',
  });
  await expect(confirmation).toBeVisible();
  expect(decodeURIComponent((await confirmation.getAttribute('href')) ?? '')).toContain(
    '1 × Kenyan Citizens (KSh 1,500)'
  );
});
