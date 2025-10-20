class HeaderBtnToggle {
  constructor() {
    this.toggleButton = document.querySelector('.js-header-btn-toggle');
    this.body = document.body;
    this.headerNav = document.querySelector('.header__dropdown');

    if (this.toggleButton) {
      this.initEvents();
    }
  }

  initEvents() {
    this.toggleButton.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleMenu();
    });

    document.addEventListener('click', (e) => {
      const isClickInsideMenu = this.headerNav?.contains(e.target);
      const isClickOnButton = this.toggleButton.contains(e.target);

      if (!isClickInsideMenu && !isClickOnButton && this.body.classList.contains('is-menu-opened')) {
        this.closeMenu();
      }
    });
  }

  toggleMenu() {
    this.toggleButton.classList.toggle('is-active');
    this.body.classList.toggle('is-menu-opened');
    this.headerNav?.classList.toggle('is-show');
  }

  closeMenu() {
    this.toggleButton.classList.remove('is-active');
    this.body.classList.remove('is-menu-opened');
    this.headerNav?.classList.remove('is-show');
  }
}

export default HeaderBtnToggle;
