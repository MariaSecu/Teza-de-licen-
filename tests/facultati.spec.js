import { test, expect } from '@playwright/test';

test('Verifica daca facultatile pot fi accesate din hedear bar', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('#menu-main-navigation-1').getByText('Facultăți').click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Economie Generală și Drept ' }).dblclick();
  const page1 = await page1Promise;
});



test('Acceseaza oferta educationala', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('#menu-main-navigation-1').getByText('Facultăți').click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Tehnologii Informaționale și' }).dblclick();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'OFERTE EDUCAȚIONALE ' }).click();
  await page1.getByRole('link', { name: 'OFERTE EDUCAȚIONALE ' }).click();
  await page1.getByRole('link', { name: 'OFERTE EDUCAȚIONALE ' }).click();
  await page1.getByRole('link', { name: 'CICLUL I – LICENȚĂ' }).click();
});

test('Verifica daca pagina colegiului Asem poate fi accesata', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('#menu-main-navigation-1').getByText('Facultăți').click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Colegiul Național de Comerț' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('heading', { name: 'Categorii' }).click();
  await page1.locator('.dropdown.header-icon > a').click();
  await page1.locator('.offcanvas-backdrop').click();
});

test('Verifica daca Scoala doctorala poate fi accesata', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('#menu-main-navigation-1').getByText('Facultăți').click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Școala Doctorală ASEM' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('heading', { name: 'Școala Doctorală ASEM', exact: true }).click();
});

test('Verifica daca programele de masterat pot fi accesate', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.locator('#menu-main-navigation-1').getByText('Facultăți').click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Şcoala Masterală de Excelen' }).click();
  const page1 = await page1Promise;
  await page1.getByRole('link', { name: 'Programe de masterat' }).click();
  await page1.getByText('Durata studiilor', { exact: true }).click();
});