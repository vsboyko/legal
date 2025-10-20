/**
 * !(i)
 * The code is included in the final file only when a function is called, for example: FLSFunctions.spollers();
 * Or when the entire file is imported, for example: import "files/script.js";
 * Unused code does not end up in the final file.

 * If we want to add a module, we should uncomment it.
 */

import { SetVH } from './modules/SetVH.js';
import initWOW from './modules/WOW.js';
import BaseHelpers from './helpers/BaseHelpers.js';
import SmoothScroll from './modules/SmoothScroll.js';
import HeaderBtnToggle from './modules/HeaderBtnToggle.js';
import SwiperInit from './modules/SwiperInit.js';
import ServicesCards from './modules/ServicesCards.js';
import PhoneMask from './modules/PhoneMask.js';

// set vh
SetVH();

// check webp/loaded page/device type
BaseHelpers.checkWebpSupport();
BaseHelpers.addTouchClass();
BaseHelpers.addLoadedClass();

document.addEventListener('DOMContentLoaded', function() {
  // animated scroll
  initWOW(220);

  // js-anchor
  SmoothScroll();

  // header nav mobile toggle
  new HeaderBtnToggle();

  // slider init
  SwiperInit();

  // services card toggle
  ServicesCards();

  // mask phone
  new PhoneMask('.js-phone-mask');
});
