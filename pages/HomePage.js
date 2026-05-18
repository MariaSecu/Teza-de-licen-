class HomePage {
  constructor(page) {
    this.page = page;
    // Locatori de bază
    this.headerLogo = page.locator('.header-logo');            // logo/site header
    this.navMenu = page.locator('nav');                        // bara principal (meniuri)
    this.footer = page.locator('footer');                      // footer (dacă există)
    this.admitereLink = page.getByRole('link', { name: 'ADMITERE' });  // exemplu de link important (depinde de site)
    this.facultatiLink = page.getByRole('link', { name: 'FACULTĂȚI' }); // alt link
    this.contactLink = page.getByRole('link', { name: 'CONTACT' });     // link contact
    // poți adăuga alți locatori: alert-uri, bannere, butoane, slider-e, etc.
  }

  async gotoHome() {
    await this.page.goto('https://ase.md/');
  }

  // Verificări / acțiuni utile
  async isLogoVisible() {
    return await this.headerLogo.isVisible();
  }

  async isNavVisible() {
    return await this.navMenu.isVisible();
  }

  async clickAdmitere() {
    await this.admitereLink.click();
  }

  async clickFacultati() {
    await this.facultatiLink.click();
  }

  async clickContact() {
    await this.contactLink.click();
  }
}

module.exports = HomePage;
