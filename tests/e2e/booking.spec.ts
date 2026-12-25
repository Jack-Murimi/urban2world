import { expect, test } from '@playwright/test';
import { gotoReady } from './helpers';

test('safari proposal modal contains focus, closes with Escape, and restores trigger', async ({
  page,
}) => {
  await gotoReady(page, '/');
  const trigger = page.getByRole('button', {
    name: 'Plan Your Safari',
    exact: true,
  });
  await trigger.click();

  const dialog = page.getByRole('dialog', {
    name: 'Plan Your African Safari',
  });
  await expect(dialog).toBeVisible();
  await expect(dialog).toBeFocused();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');

  for (let index = 0; index < 15; index += 1) {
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

test('safari customizer updates WhatsApp brief with travellers, destination, and lodge tier', async ({
  page,
}) => {
  await gotoReady(page, '/');
  await page
    .getByRole('button', { name: 'Plan Your Safari', exact: true })
    .click();
  const dialog = page.getByRole('dialog', {
    name: 'Plan Your African Safari',
  });

  await dialog
    .getByRole('button', { name: 'Increase safari adults count' })
    .click();
  await dialog
    .getByRole('button', { name: 'Increase safari children count' })
    .click();
  await dialog.getByLabel('Destination Country').selectOption('uganda');
  await dialog.getByRole('button', { name: /Platinum/ }).click();

  const proposalLink = dialog.getByRole('link', {
    name: /Start Customizing on WhatsApp/,
  });
  await expect(proposalLink).toBeVisible();
  const decoded = decodeURIComponent(
    (await proposalLink.getAttribute('href')) ?? ''
  );
  expect(decoded).toContain('Destination: Uganda');
  expect(decoded).toContain('3 adults (12+), 1 child (0–11)');
  expect(decoded).toContain('Platinum Collection');
});

test('safari customizer decreases per-person price as travellers are added', async ({
  page,
}) => {
  await gotoReady(page, '/');
  await page
    .getByRole('button', { name: 'Plan Your Safari', exact: true })
    .click();
  const dialog = page.getByRole('dialog', {
    name: 'Plan Your African Safari',
  });

  const priceEl = dialog.getByTestId('customizer-per-person-price');
  const parsePrice = async () => {
    const raw = (await priceEl.textContent()) ?? '';
    return Number(raw.replace(/[^0-9]/g, ''));
  };

  const priceFor2 = await parsePrice();
  expect(priceFor2).toBe(3375);

  await dialog
    .getByRole('button', { name: 'Increase safari adults count' })
    .click();
  const priceFor3 = await parsePrice();
  expect(priceFor3).toBeLessThan(priceFor2);

  await dialog
    .getByRole('button', { name: 'Increase safari adults count' })
    .click();
  const priceFor4 = await parsePrice();
  expect(priceFor4).toBe(2753);
  expect(priceFor4).toBeLessThan(priceFor3);

  await dialog
    .getByRole('button', { name: 'Increase safari children count' })
    .click();
  const priceFor5 = await parsePrice();
  expect(priceFor5).toBeLessThan(priceFor4);

  await dialog
    .getByRole('button', { name: 'Increase safari children count' })
    .click();
  const priceFor6 = await parsePrice();
  expect(priceFor6).toBe(2554);
  expect(priceFor6).toBeLessThan(priceFor5);
});
