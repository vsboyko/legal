// modules/SmoothScroll.js
export default function SmoothScroll() {
  const anchors = document.querySelectorAll('.js-anchor');

  if (!anchors.length) return;

  anchors.forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');

      if (!targetId || !targetId.startsWith('#')) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const targetPosition = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      const toggle = document.querySelector('.header__toggle.is-active');
      const dropdown = document.querySelector('.header__dropdown.is-show');
      const body = document.body;

      if (toggle) toggle.classList.remove('is-active');
      if (dropdown) dropdown.classList.remove('is-show');
      if (body.classList.contains('is-menu-opened')) {
        body.classList.remove('is-menu-opened');
      }
    });
  });
}
