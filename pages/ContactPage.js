const { expect } = require('@playwright/test');

class ContactPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locatori reali / rezonabili pentru pagina Contacte
    this.heading = page.getByRole('heading', { name: /Contacte/i });
    this.addressText = page.locator('text=Banulescu-Bodoni 61'); // parte din adresă
    this.emailLink = page.locator('a[href^="mailto:"]');        // link email
    this.contactForm = page.locator('form');                   // formular „Scrie-ne un mesaj”
    this.nameInput = page.locator('input[name="your-name"]');  // verifică dacă name-atributul e așa
    this.emailInput = page.locator('input[name="your-email"]');
    this.subjectSelect = page.locator('select[name="your-subject"]'); // select pentru subiect 
    this.messageTextarea = page.locator('textarea[name="your-message"]');
    this.submitButton = page.locator('button[type="submit"]');
  }

  async goto() {
    await this.page.goto('https://ase.md/contacte/');
  }

  async isPageVisible() {
    await expect(this.heading).toBeVisible();
  }

  async contactInfoIsPresent() {
    await expect(this.addressText).toBeVisible();
    await expect(this.emailLink.first()).toBeVisible();
    await expect(this.phoneLink.first()).toBeVisible();
  }

  async submitForm(name, email, subject, message) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectSelect.selectOption({ label: subject });
    await this.messageTextarea.fill(message);
    await this.submitButton.click();
  }

  async successMessageVisible() {
    // adaptat la posibila notificare — ce text apare după submit
    await expect(this.page.getByText(/mulţumim|vă mulțumim|thank you/i)).toBeVisible();
  }
}

module.exports = ContactPage;
