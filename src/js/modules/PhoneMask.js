import IMask from 'imask';

export default class PhoneMask {
  constructor(selector) {
    const elements = document.querySelectorAll(selector);
    if (elements.length === 0) return;

    elements.forEach((element) => {
      const mask = IMask(element, {
        mask: '+{7} (000) 000-00-00',
        lazy: true,
      });

      const moveCursorToFirstEmpty = () => {
        requestAnimationFrame(() => {
          const pos = mask.value.indexOf('_');
          const cursorPos = pos !== -1 ? pos : mask.value.length;
          element.setSelectionRange(cursorPos, cursorPos);
        });
      };

      const onFocus = () => {
        mask.updateOptions({ lazy: false });
        moveCursorToFirstEmpty();
      };

      element.addEventListener('focus', onFocus);
      element.addEventListener('click', moveCursorToFirstEmpty);

      element.addEventListener('animationstart', (e) => {
        if (e.animationName === 'imask-autofix') {
          moveCursorToFirstEmpty();
        }
      });

      element.addEventListener('blur', () => {
        mask.updateOptions({ lazy: true });
      });
    });
  }
}
