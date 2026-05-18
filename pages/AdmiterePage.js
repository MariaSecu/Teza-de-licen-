// pages/AdmiterePage.js
const { expect } = require('@playwright/test');

class AdmiterePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://admitere.ase.md/';
    // Selectori — adaptati dupa structura site-ului
    this.linkConditii = 'text=Condiții de admitere';        // link în meniu
    this.linkContacte = 'text=Contacte';                   // link contacte
    this.linkGhidOnline = 'text=Ghidul pentru depunerea online a actelor'; // link ghid
    this.headerTitle = 'h1';  // selector pentru titluri principale
  }

  async goto() {
    await this.page.goto(this.url);
  }

  async gotoConditii() {
    await this.page.click(this.linkConditii);
  }

  async gotoContacte() {
    await this.page.click(this.linkContacte);
  }

  async gotoGhidOnline() {
    await this.page.click(this.linkGhidOnline);
  }

  async expectHeader(titleText) {
    await expect(this.page.locator(this.headerTitle)).toHaveText(titleText);
  }
}

module.exports = AdmiterePage;
