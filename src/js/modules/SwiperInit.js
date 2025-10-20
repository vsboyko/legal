import Swiper from 'swiper';

function createSwiper(selector, options = {}) {
  const element = document.querySelector(selector);
  if (!element) return null;

  const swiper = new Swiper(element, {
    ...options,
  });

  return swiper;
}

function SwiperInit() {
  createSwiper('.js-cases-slider-init', {
    loop: false,
    spaceBetween: 24,
    slidesPerView: 'auto',
    breakpoints: {
      0: {
        spaceBetween: 16,
      },
      768: {
        spaceBetween: 24,
      },
    },
  });
}

document.addEventListener('DOMContentLoaded', SwiperInit);

export default SwiperInit;
