const categories = new Set(['all', 'bubble-tea', 'fruit', 'matcha']);

export const normaliseCategory = (value) => categories.has(value) ? value : 'all';

export const motionAllowed = (reducedMotion) => !reducedMotion;

export const getTilt = ({ clientX, clientY }, rect, maxDegrees = 4) => {
  const x = Math.max(-1, Math.min(1, (clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
  const y = Math.max(-1, Math.min(1, (clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));

  return {
    rotateX: Number((-y * maxDegrees).toFixed(2)),
    rotateY: Number((x * maxDegrees).toFixed(2)),
  };
};

const initialise = () => {
  document.documentElement.classList.add('js');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');

  const closeMenu = () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('is-open');
  };

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
  });

  nav?.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  const categoryButtons = [...document.querySelectorAll('[data-category-button]')];
  const cards = [...document.querySelectorAll('.drink-card[data-category]')];

  for (const button of categoryButtons) {
    button.addEventListener('click', () => {
      const selected = normaliseCategory(button.dataset.categoryButton);

      for (const candidate of categoryButtons) {
        candidate.setAttribute('aria-pressed', String(candidate === button));
      }

      for (const card of cards) {
        const hidden = selected !== 'all' && card.dataset.category !== selected;
        card.classList.toggle('is-filtered', hidden);
        card.toggleAttribute('hidden', hidden);
      }
    });
  }

  const reveals = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && motionAllowed(reducedMotion.matches)) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15 });

    for (const element of reveals) observer.observe(element);
  } else {
    for (const element of reveals) element.classList.add('is-visible');
  }

  const parallax = document.querySelector('.parallax-layer');
  const stage = document.querySelector('.hero-stage');

  if (stage && parallax && motionAllowed(reducedMotion.matches) && window.matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', (event) => {
      const { rotateX, rotateY } = getTilt(event, stage.getBoundingClientRect());
      parallax.style.transform = `rotate(5deg) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    stage.addEventListener('pointerleave', () => {
      parallax.style.transform = 'rotate(5deg)';
    });
  }
};

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialise, { once: true });
  } else {
    initialise();
  }
}
