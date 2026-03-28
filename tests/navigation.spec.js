import { test, expect } from '@playwright/test';

test('Acceseaza sectiunea de secretariat', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('#menu-main-navigation-1').getByText('Cercetare', { exact: true }).click();
  await page.getByRole('link', { name: 'Subdiviziuni' }).click();
  await page.getByRole('link', { name: 'Secția Juridică și Secretariat' }).click();
  await page.getByRole('heading', { name: 'Informații utile' }).click();
});

test('Navigheaza catre Relatii internationale', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.getByRole('banner').getByRole('link').filter({ hasText: /^$/ }).click();
  await page.getByRole('link', { name: 'Relații Internaționale' }).click();
  await page.getByRole('link', { name: 'Serviciul Relații Internaț' }).click();
  await page.getByRole('heading', { name: 'Biroul Proiecte și Programe' }).click();
});

test('Navigheaza catre biblioteca Asem', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('#menu-main-navigation-1').getByText('Cercetare', { exact: true }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Biblioteca ştiinţifică ASEM' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'E-resurse' }).click();
  await page1.getByRole('link', { name: 'Biblioteci electronice' }).click();
});