import { expect, test } from '@playwright/test';
import { gotoReady } from './helpers';

const DISCOVER_CATEGORIES = [
  'Safaris',
  'National Parks',
  'Accommodations',
  'Activities',
  'Great Migration',
  'Gorilla Trekking',
];

test('homepage Discover Africa section lists all six categories and navigates cleanly', async ({
  page,
}) => {
  await gotoReady(page, '/');
  const section = page.locator('#discover-africa');
  await section.scrollIntoViewIfNeeded();
  await expect(
    section.getByRole('heading', { name: 'Discover Africa' })
  ).toBeVisible();

  for (const label of DISCOVER_CATEGORIES) {
    await expect(section.getByRole('link', { name: new RegExp(label) })).toBeVisible();
  }

  await section.getByRole('link', { name: /National Parks/ }).click();
  await expect(page).toHaveURL(/\/national-parks$/);
  await expect(page.locator('h1')).toBeVisible();
});

test('category switcher bar navigates between Discover Africa guide pages', async ({
  page,
}) => {
  await gotoReady(page, '/national-parks');
  const bar = page.getByRole('navigation', {
    name: 'Discover Africa sections',
  });
  await expect(
    bar.getByRole('link', { name: 'National Parks' })
  ).toHaveAttribute('aria-current', 'page');

  await bar.getByRole('link', { name: 'Accommodations' }).click();
  await expect(page).toHaveURL(/\/accommodations$/);
  await expect(
    page
      .getByRole('navigation', { name: 'Discover Africa sections' })
      .getByRole('link', { name: 'Accommodations' })
  ).toHaveAttribute('aria-current', 'page');

  await page
    .getByRole('navigation', { name: 'Discover Africa sections' })
    .getByRole('link', { name: 'Gorilla Trekking' })
    .click();
  await expect(page).toHaveURL(/\/gorilla-trekking$/);
  await expect(page.locator('h1')).toBeVisible();
});

test('desktop header Discover Africa dropdown opens, closes with Escape, and navigates', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await gotoReady(page, '/');

  const trigger = page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('button', { name: 'Discover Africa' });
  await trigger.click();

  const menu = page.locator('#desktop-discover-menu');
  await expect(menu).toBeVisible();
  for (const label of DISCOVER_CATEGORIES) {
    await expect(menu.getByRole('link', { name: new RegExp(label) })).toBeVisible();
  }

  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();

  await trigger.click();
  await expect(menu).toBeVisible();
  await menu.getByRole('link', { name: /Activities/ }).click();
  await expect(page).toHaveURL(/\/activities$/);
  await expect(page.locator('h1')).toBeVisible();
});

test('mobile drawer displays all six Discover Africa options and navigates', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoReady(page, '/');

  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  const drawer = page.locator('#mobile-navigation');
  await expect(drawer).toBeVisible();

  for (const label of DISCOVER_CATEGORIES) {
    await expect(drawer.getByRole('link', { name: label, exact: true })).toBeVisible();
  }

  await drawer.getByRole('link', { name: 'Great Migration', exact: true }).click();
  await expect(page).toHaveURL(/\/great-migration$/);
  await expect(page.locator('h1')).toBeVisible();
});
