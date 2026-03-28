const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');

//import { test, expect } from '@playwright/test';

test('test de proba', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('#menu-main-navigation-1').getByText('Student ASEM').click();
  await page.getByRole('link', { name: 'Calendarul academic' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Învățământ cu frecvență redus' }).first().click();
  const page1 = await page1Promise;
});

test('Verifica daca logo-ul este afisat corect', async ({ page }) => {
  await page.goto('https://ase.md/');

  // Selectăm logo-ul 
  const logo = page.locator('.kingster-header-container-inner > .kingster-logo');

  // Verificăm că logo-ul este vizibil
  await expect(logo).toBeVisible();
  await page.waitForTimeout(2000);
});

test('Verifica daca limba de afisare poate fi schimbata', async ({ page }) => {
  await page.goto('https://ase.md/');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'en', exact: true }).nth(1).click();
  const page1 = await page1Promise;
  //await page1.getByRole('link', { name: 'international@ase.md' }).click();
  await page1.getByRole('link', { name: 'English (United Kingdom)' }).click();
  await page.waitForTimeout(6000);
});

test('schimbarea limbii pentru studentul strain si depunerea actelor online', async ({ page }) => {
  await page.goto('https://ase.md/');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'en', exact: true }).nth(1).click();
  const page1 = await page1Promise;
  const page2Promise = page1.waitForEvent('popup');
  await page1.getByRole('link', { name: 'ПРИЕМ АБИТУРИЕНТОВ' }).click();
  const page2 = await page2Promise;
  const page3Promise = page2.waitForEvent('popup');
  await page2.getByRole('link', { name: '  Подать онлайн заявку!' }).click();
  const page3 = await page3Promise;
  await page3.getByRole('button', { name: 'Depune dosarul pentru concurs' }).click();
  await page3.getByRole('button', { name: 'Continuă' }).click();
  await page3.getByRole('img', { name: 'EVOSign (pilotare)' }).click();
  await page3.getByRole('button', { name: 'Nu pot scana codul QR' }).click();
  await page3.getByPlaceholder('IDNP').click();
});

test('Turul virtual al universitatii', async ({ page }) => {
  await page.goto('https://ase.md/');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'icon-play' }).click();
  const page1 = await page1Promise;
  await page.waitForTimeout(2000);
});