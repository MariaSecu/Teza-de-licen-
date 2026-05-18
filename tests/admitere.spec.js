const { test, expect } = require('@playwright/test');
const AdmiterePage = require('../pages/AdmiterePage');

test('Verifica ca pagina actuala 2025 de admitere poate fi accesata', async ({ page }) => {
  await page.goto('https://ase.md/');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Admiterea' }).click();
  const page1 = await page1Promise;
  await page1.getByText('Calendarul admiterii').click();
  await page1.getByText('Depunerea online a dosarului').click();
  await page.waitForTimeout(5000);

});

  test('Pagina de Contacte pentru Admitere este accesibila', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.getByRole('link', { name: 'Contacte' }).click();
  await page.getByRole('heading', { name: 'Administrația' }).click();
  await page.getByRole('heading', { name: 'Facultăți' }).click();
   await page.getByRole('textbox', { name: 'Nume, Prenume' }).click();
  await page.getByRole('textbox', { name: 'Nume, Prenume' }).fill('Test Teza');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('testteza@gmail.com');
  await page.getByLabel('Subiect *').selectOption('Integritatea academică');
  await page.getByRole('textbox', { name: 'Mesaj' }).click();
  await page.getByRole('textbox', { name: 'Mesaj' }).fill('mesaj de testare');
  await page.getByRole('button', { name: 'Trimite' }).click();
  await page.getByText('Your responses were').click();
  await page.locator('.kingster-header-container-inner > .kingster-logo > .kingster-logo-inner > a').click();
});

test('Accesarea platformei eAdmitere', async ({ page }) => {
  await page.goto('https://ase.md/');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Admiterea' }).click();
  const page1 = await page1Promise;
 const page2Promise = page1.waitForEvent('popup');
  await page1.locator('.gdlr-core-text-box-item-content > a').click();
  const page2 = await page2Promise;
  await page2.getByRole('button', { name: 'Depune dosarul pentru concurs' }).click();
  await page2.getByRole('button', { name: 'Continuă' }).click();
});

test('Verifica taxa de studii si conditiile de admitere pentru straini', async ({ page }) => {
  await page.goto('https://ase.md/');
  const page1Promise = page.waitForEvent('popup');
  await page.locator('div').filter({ hasText: /^Admiterea 2025$/ }).nth(1).click();
  const page1 = await page1Promise;
 await page1.getByRole('link', { name: 'Taxe de studii' }).click();
  await page1.getByRole('columnheader', { name: 'Cetățenii țărilor Ucraina și' }).click();
  await page1.getByRole('columnheader', { name: 'Cetățenii altor state' }).click();
  await page1.getByRole('heading', { name: 'Ciclul II - Masterat' }).click();
  await page1.getByRole('columnheader', { name: 'Taxa pentru un an de studii,' }).click();
  await page1.getByRole('columnheader', { name: 'Cetățenii altor state' }).click();
});

test('Verifica calendarul admiterii si ordinul de inmatriculare', async ({ page }) => {
  await page.goto('https://ase.md/');
  const page1Promise = page.waitForEvent('popup');
  await page.locator('div').filter({ hasText: /^Admiterea 2025$/ }).nth(1).click();
  const page1 = await page1Promise;
  await page1.locator('#mega-menu-main_menu').getByRole('link', { name: 'Calendarul admiterii' }).click();
  await page1.getByRole('heading', { name: 'Facilități' }).click();
  await page1.getByText('concurs repetat pentru').click();
  await page1.getByRole('link', { name: 'Ordine de înmatriculare' }).click();
  const page2Promise = page1.waitForEvent('popup');
  await page1.locator('#gdlr-core-column-1').getByRole('link').filter({ hasText: /^$/ }).click();
  const page2 = await page2Promise;
  await page1.getByRole('heading', { name: 'Facilități' }).click();
});

