const { test, expect } = require('@playwright/test');
const ContactPage = require('../pages/ContactPage');

test('Verifica daca butonul Contacte si fb este functional', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.getByRole('link', { name: 'Contacte' }).click();
  await page.getByText('| ASEMContacte').nth(1).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: '' }).first().click();
  const page1 = await page1Promise;
  await page1.getByLabel('Close').click();
});

test('Verifica ca pagina Tehnologii informationale poate fi accesata', async ({ page }) => {
  await page.goto('https://ase.md/');
  await page.getByRole('link', { name: 'Contacte' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Tehnologii Informaționale și' }).click();
  const page1 = await page1Promise;
  await page1.getByPlaceholder('Numele tău*').click();
  await page1.getByPlaceholder('Numele tău*').fill('test');
  await page1.getByRole('textbox', { name: 'Email*' }).click();
  await page1.getByRole('textbox', { name: 'Email*' }).fill('test@gmail.com');
  await page1.getByPlaceholder('Subiect*').click();
  await page1.getByPlaceholder('Subiect*').fill('Admitere');
  await page1.getByPlaceholder('Mesaj*').click();
  await page1.getByPlaceholder('Mesaj*').fill('Buna ziua.');
  await page1.getByRole('button', { name: 'Trimite' }).click();
  //await page1.getByLabel('Formular de contact').getByText('Unul sau mai multe câmpuri au').click();
});

test('Verifica scrierea unui mesaj pe pagina Contacte', async ({ page }) => {
  await page.goto('https://ase.md/');
   await page.getByRole('link', { name: 'Contacte' }).click();
  await page.getByRole('textbox', { name: 'Nume, Prenume' }).click();
  await page.getByRole('textbox', { name: 'Nume, Prenume' }).fill('testare control');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('testare@gmail.com');
  await page.getByLabel('Subiect *').selectOption('Activitatea de cercetare');
  await page.getByRole('textbox', { name: 'Mesaj' }).click();
  await page.getByRole('textbox', { name: 'Mesaj' }).fill('Mesaj de testare');
  await page.getByRole('button', { name: 'Trimite' }).click();
  await page.getByText('Your responses were').click();
});

test('Verifica mesajul de eroare pentru formularul de submit', async ({ page }) => {
 await page.goto('https://ase.md/');
  await page.getByRole('link', { name: 'Contacte' }).click();
  await page.getByRole('textbox', { name: 'Nume, Prenume' }).click();
  await page.getByRole('textbox', { name: 'Nume, Prenume' }).fill('verific test');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('test@mail.com');
  await page.getByRole('textbox', { name: 'Mesaj' }).click();
  await page.getByRole('textbox', { name: 'Mesaj' }).fill('Admitere');
  await page.getByRole('button', { name: 'Trimite' }).click();
  await page.getByText('There was a problem with your').click();
  await page.getByText('Subiect cannot be blank.').click();
});