import { initTerminal } from './terminal';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Old shared links such as dhanrajgupta.xyz/#exchanges now live on /links.
const legacyAnchors: Record<string, string> = {
  '#exchanges': '/links#exchanges',
  '#wallets': '/links#wallets',
};
const redirectLegacyAnchor = () => {
  const target = legacyAnchors[location.hash];
  if (location.pathname === '/' && target) location.replace(target);
};
redirectLegacyAnchor();
window.addEventListener('hashchange', redirectLegacyAnchor);

const announce = (message: string) => {
  const region = document.getElementById('sr-status');
  if (!region) return;
  region.textContent = '';
  window.setTimeout(() => (region.textContent = message), 50);
};

function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;

  const onScroll = () => nav.toggleAttribute('data-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const links = [...nav.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  const byId = new Map<string, HTMLAnchorElement>();
  for (const link of links) {
    const id = link.hash.slice(1);
    if (id && document.getElementById(id)) byId.set(id, link);
  }
  if (byId.size) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          links.forEach((link) => link.removeAttribute('aria-current'));
          byId.get(entry.target.id)?.setAttribute('aria-current', 'true');
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    byId.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  const menu = document.getElementById('mobile-menu');
  menu?.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => {
      if (menu.matches(':popover-open')) menu.hidePopover();
    }),
  );
}

function initSpotlight() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const hero = document.querySelector<HTMLElement>('[data-hero]');

  document.addEventListener(
    'pointermove',
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const card = target?.closest<HTMLElement>('[data-spotlight]');
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }
      if (hero && target && hero.contains(target)) {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty('--hx', `${event.clientX - rect.left}px`);
        hero.style.setProperty('--hy', `${event.clientY - rect.top}px`);
      }
    },
    { passive: true },
  );
}

function initCopyButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const text = button.dataset.copy ?? '';
      try {
        await navigator.clipboard.writeText(text);
        button.setAttribute('data-copied', '');
        announce(`Copied ${text}`);
        window.setTimeout(() => button.removeAttribute('data-copied'), 1600);
      } catch {
        announce('Copy failed. Select the text and press Ctrl+C.');
      }
    });
  });
}

function initBuildFilters() {
  const bar = document.querySelector<HTMLElement>('[data-filter-bar]');
  const grid = document.querySelector<HTMLElement>('[data-builds]');
  if (!bar || !grid) return;
  bar.hidden = false;

  const buttons = [...bar.querySelectorAll<HTMLButtonElement>('button[data-filter]')];
  const cards = [...grid.querySelectorAll<HTMLElement>('[data-tags]')];

  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      const filter = button.dataset.filter ?? 'all';
      let shown = 0;
      for (const card of cards) {
        const match = filter === 'all' || (card.dataset.tags ?? '').split(' ').includes(filter);
        card.hidden = !match;
        card.classList.remove('is-in');
        if (match) {
          shown++;
          if (!reduceMotion) {
            void card.offsetWidth;
            card.classList.add('is-in');
          }
        }
      }
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      announce(`${shown} ${shown === 1 ? 'build' : 'builds'} shown`);
    }),
  );
}

function initChain() {
  const chain = document.querySelector<HTMLElement>('[data-chain]');
  const controls = document.querySelector<HTMLElement>('[data-chain-controls]');
  if (!chain || !controls) return;
  controls.hidden = false;

  const buttons = [...controls.querySelectorAll<HTMLButtonElement>('[data-dir]')];
  const step = () => {
    const block = chain.querySelector<HTMLElement>('.block');
    return block ? (block.offsetWidth + 34) * 2 : 600;
  };
  const update = () => {
    const max = chain.scrollWidth - chain.clientWidth - 2;
    buttons.forEach((b) => {
      b.disabled = b.dataset.dir === '-1' ? chain.scrollLeft <= 2 : chain.scrollLeft >= max;
    });
  };

  buttons.forEach((b) =>
    b.addEventListener('click', () =>
      chain.scrollBy({ left: Number(b.dataset.dir) * step(), behavior: reduceMotion ? 'auto' : 'smooth' }),
    ),
  );
  chain.addEventListener('scroll', () => window.requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', update);
  update();
}

function initContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const status = form?.querySelector<HTMLElement>('[data-form-status]');
  const submit = form?.querySelector<HTMLButtonElement>('[data-submit]');
  if (!form || !status || !submit) return;

  const setStatus = (message: string, state: 'pending' | 'ok' | 'error') => {
    status.textContent = message;
    status.dataset.state = state;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;
    setStatus('Sending…', 'pending');
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        form.reset();
        setStatus("Thanks, your message is on its way. I'll reply within 24 hours.", 'ok');
      } else {
        const data = (await response.json().catch(() => null)) as { errors?: { message: string }[] } | null;
        const detail = data?.errors?.map((e) => e.message).join(' ');
        setStatus(detail || 'That didn’t go through. Please email me directly instead.', 'error');
      }
    } catch {
      setStatus('Network error. Please email me directly instead.', 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

initNav();
initSpotlight();
initCopyButtons();
initBuildFilters();
initChain();
initContactForm();

const terminal = document.querySelector<HTMLElement>('[data-terminal]');
if (terminal) initTerminal(terminal, reduceMotion);
