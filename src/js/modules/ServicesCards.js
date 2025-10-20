export default function ServicesCards(root = document) {
  const btnSelector = '.js-services-card-btn';
  const cardSelector = '.services-card';
  const activeClass = 'is-show';

  const created = new WeakMap();

  const makeId = (prefix = 'id') =>
    `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

  const ensureA11y = (card) => {
    let info = created.get(card) || { cardIdCreated: false, btnIdCreated: false };
    const btn = card.querySelector(btnSelector);
    if (!btn) return;

    if (!card.id) {
      card.id = makeId('services-card');
      info.cardIdCreated = true;
    }

    if (!btn.id) {
      btn.id = makeId('services-btn');
      info.btnIdCreated = true;
    }

    btn.setAttribute('aria-controls', card.id);

    const expanded = card.classList.contains(activeClass);
    btn.setAttribute('aria-expanded', String(Boolean(expanded)));

    if (!card.hasAttribute('role')) {
      card.setAttribute('role', 'region');
    }
    if (!card.hasAttribute('aria-labelledby')) {
      card.setAttribute('aria-labelledby', btn.id);
    }

    created.set(card, info);
  };

  const cleanupA11yForCard = (card) => {
    const info = created.get(card) || {};
    const btn = card.querySelector(btnSelector);
    if (btn) {
      btn.removeAttribute('aria-controls');
      btn.removeAttribute('aria-expanded');
      if (info.btnIdCreated && btn.id) btn.removeAttribute('id');
    }
    if (card.hasAttribute('aria-labelledby')) card.removeAttribute('aria-labelledby');

    if (info.cardIdCreated && card.id) card.removeAttribute('id');

    created.delete(card);
  };

  const closeOther = (card) => {
    const other = root.querySelector(`${cardSelector}.${activeClass}`);
    if (other && other !== card) {
      const otherBtn = other.querySelector(btnSelector);
      other.classList.remove(activeClass);
      if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
    }
  };

  const scrollToCard = (card) => {
    const margin = 12;
    const rect = card.getBoundingClientRect();
    const target = window.scrollY + rect.top - margin;
    window.scrollTo({ top: Math.max(0, Math.floor(target)), behavior: 'smooth' });
  };

  const onClick = (e) => {
    const btn = e.target.closest(btnSelector);
    if (!btn) return;
    const card = btn.closest(cardSelector);
    if (!card) return;

    const expanded = card.classList.contains(activeClass);
    closeOther(card);
    card.classList.toggle(activeClass, !expanded);
    btn.setAttribute('aria-expanded', String(!expanded));

    if (!expanded) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          scrollToCard(card);
        });
      });
    }
  };

  const onKey = (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const btn = e.target.closest(btnSelector);
    if (!btn) return;
    e.preventDefault();
    btn.click();
  };

  function init() {
    const cards = root.querySelectorAll(cardSelector);
    cards.forEach(card => ensureA11y(card));

    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
  }

  function destroy() {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKey);

    root.querySelectorAll(`${cardSelector}.${activeClass}`).forEach(card => {
      card.classList.remove(activeClass);
    });

    root.querySelectorAll(cardSelector).forEach(card => {
      cleanupA11yForCard(card);
    });
  }

  init();
  return { destroy };
}
