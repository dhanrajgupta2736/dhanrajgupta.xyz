import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, Flip);

declare global {
  interface Window {
    __dgReady?: boolean;
  }
}

window.__dgReady = true;

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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

/* ---------------------------------------------------------------- theme */
function initTheme() {
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')];
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

  const sync = (theme: string) => {
    for (const button of buttons) {
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    }
    if (meta) meta.content = theme === 'dark' ? '#0a0816' : '#fbf9ff';
  };

  const apply = (theme: string) => {
    root.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* private mode */
    }
    sync(theme);
    ScrollTrigger.refresh();
  };

  sync(root.dataset.theme ?? 'light');

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      if (!document.startViewTransition || reduceMotion) {
        apply(next);
        return;
      }
      const rect = button.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const transition = document.startViewTransition(() => apply(next));
      transition.ready
        .then(() => {
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 700, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
          );
        })
        .catch(() => {});
    });
  }

  // Follow the system setting until the visitor picks a theme.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('theme');
    } catch {
      /* ignore */
    }
    if (!saved) {
      root.dataset.theme = event.matches ? 'dark' : 'light';
      sync(root.dataset.theme);
    }
  });
}

/* ---------------------------------------------------------------- nav */
function initNav() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const bar = document.querySelector<HTMLElement>('[data-progress-bar]');

  const onScroll = () => {
    nav?.toggleAttribute('data-scrolled', window.scrollY > 12);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (!nav) return;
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

/* ---------------------------------------------------------------- reveal */
function initReveal() {
  const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  if (!('IntersectionObserver' in window) || !root.classList.contains('anim')) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      entering.forEach((el, i) => {
        el.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
        el.classList.add('is-in');
        observer.unobserve(el);
        window.setTimeout(() => (el.style.transitionDelay = ''), 1400);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------- numbers */
function initCounters() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-count]')];
  const format = (value: number, decimals: number) => value.toFixed(decimals);
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count);
    const decimals = Number(el.dataset.decimals ?? 0);
    const from = el.dataset.plain ? target - 20 : 0;
    if (reduceMotion) {
      el.textContent = format(target, decimals);
      return;
    }
    const counter = { v: from };
    gsap.to(counter, {
      v: target,
      duration: 1.6,
      ease: 'power3.out',
      onUpdate: () => (el.textContent = format(counter.v, decimals)),
    });
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        run(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.6 },
  );
  els.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------- clock */
function initClock() {
  const el = document.querySelector<HTMLTimeElement>('[data-clock]');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const tick = () => (el.textContent = fmt.format(new Date()).toUpperCase());
  tick();
  window.setInterval(tick, 30_000);
}

/* ---------------------------------------------------------------- hero card */
function initHeroCard() {
  const area = document.querySelector<HTMLElement>('[data-parallax-root]');
  const card = document.querySelector<HTMLElement>('[data-tilt]');
  if (!area || !card || !finePointer || reduceMotion) return;

  area.addEventListener('pointermove', (event) => {
    const a = area.getBoundingClientRect();
    area.style.setProperty('--mx', (((event.clientX - a.left) / a.width) * 2 - 1).toFixed(3));
    area.style.setProperty('--my', (((event.clientY - a.top) / a.height) * 2 - 1).toFixed(3));

    const r = card.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (event.clientY - r.top) / r.height));
    card.style.setProperty('--ry', `${((px - 0.5) * 22).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${((0.5 - py) * 22).toFixed(2)}deg`);
    card.style.setProperty('--px', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--py', `${(py * 100).toFixed(1)}%`);
    card.setAttribute('data-active', '');
  });

  area.addEventListener('pointerleave', () => {
    area.style.setProperty('--mx', '0');
    area.style.setProperty('--my', '0');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.removeAttribute('data-active');
  });
}

/* ---------------------------------------------------------------- magnetic */
function initMagnetic() {
  if (!finePointer || reduceMotion) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (event) => {
      const r = el.getBoundingClientRect();
      const x = (event.clientX - r.left - r.width / 2) * 0.25;
      const y = (event.clientY - r.top - r.height / 2) * 0.35;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.translate = '';
    });
  });
}

/* ---------------------------------------------------------------- scroll fx */
function initScrollEffects() {
  const fill = document.querySelector<HTMLElement>('[data-timeline-fill]');
  const timeline = document.querySelector<HTMLElement>('[data-timeline]');
  if (reduceMotion) {
    if (fill) fill.style.transform = 'scaleY(1)';
    return;
  }

  if (fill && timeline) {
    gsap.to(fill, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: timeline, start: 'top 75%', end: 'bottom 60%', scrub: 0.4 },
    });
  }

  // Featured project cards shrink and dim as the next one slides over them.
  const media = gsap.matchMedia();
  media.add('(min-width: 961px)', () => {
    const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card, {
        scale: 0.92,
        '--dim': 0.45,
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 25%', scrub: true },
      });
    });
  });

  // Floating blobs drift a little with scroll.
  gsap.utils.toArray<HTMLElement>('.hero .blob').forEach((blob, i) => {
    gsap.to(blob, {
      yPercent: (i % 2 ? -1 : 1) * 30,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  });
}

/* ---------------------------------------------------------------- copy */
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

/* ---------------------------------------------------------------- filters */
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
      const state = reduceMotion ? null : Flip.getState(cards);
      let shown = 0;
      for (const card of cards) {
        const match = filter === 'all' || (card.dataset.tags ?? '').split(' ').includes(filter);
        card.hidden = !match;
        if (match) {
          shown++;
          card.classList.add('is-in');
        }
      }
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      if (state) {
        Flip.from(state, {
          duration: 0.6,
          ease: 'power3.inOut',
          absolute: true,
          onEnter: (els) =>
            gsap.fromTo(els, { opacity: 0, scale: 0.88 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }),
        });
      }
      announce(`${shown} ${shown === 1 ? 'build' : 'builds'} shown`);
    }),
  );
}

/* ---------------------------------------------------------------- confetti */
function confetti(from: HTMLElement) {
  if (reduceMotion) return;
  const r = from.getBoundingClientRect();
  const colors = ['#7c5cff', '#ff4fa3', '#ff8a3d', '#ffcd3c', '#14d1bd', '#3d8bff'];
  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.position = 'fixed';
  layer.style.inset = '0';
  layer.style.pointerEvents = 'none';
  layer.style.zIndex = '120';
  document.body.append(layer);
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement('i');
    const size = 6 + Math.random() * 7;
    piece.style.position = 'absolute';
    piece.style.left = `${r.left + r.width / 2}px`;
    piece.style.top = `${r.top + r.height / 2}px`;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * (Math.random() > 0.5 ? 0.45 : 1)}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.borderRadius = Math.random() > 0.6 ? '50%' : '2px';
    layer.append(piece);
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 260;
    piece.animate(
      [
        { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1 },
        {
          transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 120}px) rotate(${Math.random() * 720}deg)`,
          opacity: 1,
          offset: 0.6,
        },
        {
          transform: `translate(${Math.cos(angle) * dist * 1.2}px, ${Math.sin(angle) * dist + 220}px) rotate(${Math.random() * 1080}deg)`,
          opacity: 0,
        },
      ],
      { duration: 1400 + Math.random() * 800, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)', fill: 'forwards' },
    );
  }
  window.setTimeout(() => layer.remove(), 2500);
}

/* ---------------------------------------------------------------- form */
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
        confetti(submit);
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

initTheme();
initNav();
initReveal();
initCounters();
initClock();
initHeroCard();
initMagnetic();
initScrollEffects();
initCopyButtons();
initBuildFilters();
initContactForm();
