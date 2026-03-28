const { expect } = require('@playwright/test');

class FacultatiPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.url = 'https://ase.md/prezentare-facultati-1-6/';
    // Selector generic pentru elementele unde apar facultatile
    this.facultyNameSelector = 'main li, main ul li, main .content li, main table td'; 
    // (ar trebui adaptat după DOM exact)
  }

  async goto() {
    await this.page.goto(this.url);
  }

  async getFacultyNames() {
    // Returnează toate texturile din elementele care pot reprezenta facultăți
    return await this.page.locator(this.facultyNameSelector).allTextContents();
  }

  async openFaculty(name) {
    await this.page.click(`text=${name}`);
  }

  async expectHeader(name) {
    await expect(this.page.locator('h1, h2')).toHaveText(new RegExp(name, 'i'));
  }
}

module.exports = { FacultatiPage };
