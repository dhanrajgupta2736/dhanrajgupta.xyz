// Animated "proof.log" terminal in the hero. The static HTML already shows the
// first log, so the page reads fine without JavaScript or with reduced motion.

const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export function initTerminal(root: HTMLElement, reduceMotion: boolean): void {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  const tabList = root.querySelector<HTMLElement>('[role="tablist"]');
  const progress = root.querySelector<HTMLElement>('[data-progress]');
  if (!tabs.length || tabs.length !== panels.length) return;

  tabList?.removeAttribute('hidden');

  let run = 0;
  let inView = true;
  let hovered = false;
  let bar: Animation | undefined;

  const select = (index: number) => {
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
    });
  };

  // Resolves false if a newer run has started; waits while off-screen.
  const ready = async (id: number) => {
    while (id === run && (!inView || document.hidden)) await sleep(200);
    return id === run;
  };

  const hold = async (ms: number, id: number) => {
    bar?.cancel();
    bar = progress?.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
      duration: ms,
      easing: 'linear',
      fill: 'forwards',
    });
    let left = ms;
    while (left > 0) {
      await sleep(100);
      if (id !== run) return false;
      if (hovered || !inView || document.hidden) {
        bar?.pause();
      } else {
        bar?.play();
        left -= 100;
      }
    }
    return id === run;
  };

  const type = async (index: number, id: number) => {
    const panel = panels[index];
    const typed = panel.querySelector<HTMLElement>('[data-type]');
    const lines = [...panel.querySelectorAll<HTMLElement>('[data-line]')];
    const text = typed?.dataset.type ?? '';

    root.dataset.anim = '';
    lines.forEach((line) => line.classList.remove('is-on'));
    if (typed) typed.textContent = '';
    bar?.cancel();

    root.dataset.typing = '';
    for (let c = 1; c <= text.length; c++) {
      if (!(await ready(id))) return false;
      if (typed) typed.textContent = text.slice(0, c);
      await sleep(16 + Math.random() * 26);
    }
    delete root.dataset.typing;

    await sleep(240);
    for (const line of lines) {
      if (!(await ready(id))) return false;
      line.classList.add('is-on');
      await sleep(260);
    }
    return id === run;
  };

  const loop = async (start: number, skipFirstTyping: boolean) => {
    const id = ++run;
    let index = start;
    let skip = skipFirstTyping;
    while (id === run) {
      select(index);
      if (!skip && !(await type(index, id))) return;
      skip = false;
      if (!(await hold(4600, id))) return;
      index = (index + 1) % panels.length;
    }
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      if (reduceMotion) {
        select(i);
      } else {
        void loop(i, false);
      }
    });
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = (i + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].focus();
      tabs[next].click();
    });
  });

  if (reduceMotion) return;

  root.addEventListener('pointerenter', () => (hovered = true));
  root.addEventListener('pointerleave', () => (hovered = false));
  root.addEventListener('focusin', () => (hovered = true));
  root.addEventListener('focusout', () => (hovered = false));
  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
    },
    { threshold: 0.2 },
  ).observe(root);

  void loop(0, true);
}
