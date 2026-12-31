// Runs before first paint so the page never flashes the wrong theme.
(function () {
  var root = document.documentElement;
  var theme = 'light';
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) theme = 'dark';
  } catch (e) {}
  root.setAttribute('data-theme', theme);
  root.classList.add('js');

  // Scroll-reveal hides content until the main script shows it. If that script
  // hasn't started within 3 seconds, show everything instead.
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    root.classList.add('anim');
    setTimeout(function () {
      if (!window.__dgReady) root.classList.remove('anim');
    }, 3000);
  }
})();
