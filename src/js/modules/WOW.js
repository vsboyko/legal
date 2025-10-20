import { WOW } from 'wowjs';

export default function initWOW(offset = 40) {
  const wow = new WOW({
    offset: offset,
    mobile: false,
  });
  wow.init();
}
