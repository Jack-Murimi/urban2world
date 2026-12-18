import type { Page, Response } from '@playwright/test';

export async function gotoReady(
  page: Page,
  route: string
): Promise<Response | null> {
  const response = await page.goto(route);
  await page.waitForLoadState('networkidle');
  return response;
}
