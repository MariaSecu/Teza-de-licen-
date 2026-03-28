import { test, expect } from '@playwright/test';

test('Verifica daca informatia poate fi cautat cu un cuvant complet', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('.icon_search').click();
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).fill('informatica');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.locator('.icon_search').click();
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).fill('orarul lectiilor');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByRole('link', { name: 'Orarul Lecțiilor' }).click();
});

test('Verifca daca rezultatele sunt afisate la introducerea de cateva caractere', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('.icon_search').click();
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).fill('inf');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.locator('.kingster-main-menu-right-wrap').click();
  await page.locator('.icon_search').click();
  await page.getByRole('textbox', { name: 'Search...' }).click();
  await page.getByRole('textbox', { name: 'Search...' }).fill('info');
  await page.getByRole('button', { name: 'Search' }).click();
});