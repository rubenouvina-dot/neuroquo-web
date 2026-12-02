(() => {
  const menu = document.querySelector('.nq-mobile');
  const menuBox = menu?.querySelector('summary');
  const wide = window.matchMedia('(min-width: 861px)');
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    menu.open = false;
    const dest = document.getElementById(a.hash.slice(1));
    if (dest) dest.focus({ preventScroll: true });
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu?.open) {
      menu.open = false;
      menuBox?.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (menu?.open && !menu.contains(event.target)) menu.open = false;
  });
  wide.addEventListener('change', (event) => {
    if (event.matches && menu) menu.open = false;
  });

  const bar = document.querySelector('.nq-progress');
  const links = [...document.querySelectorAll('.top nav a[href^="#"]')];
  const sections = [...new Set(links.map((a) => a.hash.slice(1)))].map((id) => document.getElementById(id)).filter(Boolean);
  let frame = 0;
  let selected = null;
  function paint() {
    frame = 0;
    const root = document.documentElement;
    const max = root.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0) + ')';
    const line = Math.min(175, window.innerHeight * .3);
    const current = max > 0 && window.scrollY >= max - 3 ? sections.at(-1) :
      [...sections].reverse().find((el) => el.getBoundingClientRect().top <= line);
    const id = current?.id ?? null;
    if (id !== selected) {
      selected = id;
      for (const link of links) {
        if (link.hash.slice(1) === id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
  }
  function queue() { if (!frame) frame = requestAnimationFrame(paint); }
  window.addEventListener('scroll', queue, { passive:true });
  window.addEventListener('resize', queue, { passive:true });
  window.addEventListener('load', queue);
  document.querySelectorAll('.mesas details').forEach((row) => row.addEventListener('toggle', queue));
  queue();
})();
