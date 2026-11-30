// TEMPORARY – logo test switcher. Swaps the header logo between the current one
// and the 4 new options (assets/logo-01…04.svg). The choice is remembered in
// localStorage so it follows you across pages; ?logo=1…4 (or ?logo=0 for the
// current logo) in the URL picks one directly, handy for sending a link.
// To remove: delete this file, its <script> tags and assets/logo-0X.svg.
(function () {
  const OPTIONS = [
    { label: 'נוכחי', src: 'assets/logo.svg' },
    { label: '1', src: 'assets/logo-01.svg' },
    { label: '2', src: 'assets/logo-02.svg' },
    { label: '3', src: 'assets/logo-03.svg' },
    { label: '4', src: 'assets/logo-04.svg' },
  ];
  const KEY = 'logo-test';
  const imgs = document.querySelectorAll('.site-header__logo-img');
  if (!imgs.length) return;

  let current = 0;
  try { current = Number(localStorage.getItem(KEY)) || 0; } catch (e) {}
  const fromUrl = new URLSearchParams(location.search).get('logo');
  if (fromUrl !== null && OPTIONS[Number(fromUrl)]) current = Number(fromUrl);
  if (!OPTIONS[current]) current = 0;

  const style = document.createElement('style');
  style.textContent = `
    /* The new logos carry a second line, so they get a bit more height */
    .site-header__logo-img.is-new-logo { height: 56px; }
    .logo-switch {
      position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
      z-index: 70; display: flex; align-items: center; gap: 4px;
      padding: 4px 4px 4px 12px; border-radius: 999px;
      background: #161616; color: #fff; font: 400 14px/1 Assistant, sans-serif;
      box-shadow: 0 4px 16px rgba(0,0,0,.2);
    }
    .logo-switch__title { padding-inline: 4px 6px; }
    .logo-switch button {
      min-width: 36px; height: 36px; padding: 0 10px; border: 0; border-radius: 999px;
      background: transparent; color: inherit; font: inherit; cursor: pointer;
    }
    .logo-switch button:hover { background: rgba(255,255,255,.15); }
    .logo-switch button[aria-pressed="true"] { background: #fff; color: #161616; font-weight: 700; }
    .logo-switch button:focus-visible { outline: 2px solid #ffb900; outline-offset: 2px; }
    @media (max-width: 760px) {
      .site-header__logo-img.is-new-logo { height: 44px; }
      .logo-switch { bottom: 88px; } /* clear of the accessibility button */
    }
  `;
  document.head.appendChild(style);

  const bar = document.createElement('div');
  bar.className = 'logo-switch';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'בדיקת לוגו');
  bar.innerHTML = '<span class="logo-switch__title">לוגו:</span>';
  const buttons = OPTIONS.map((opt, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = opt.label;
    b.setAttribute('aria-label', i ? 'לוגו ' + opt.label : 'לוגו נוכחי');
    b.addEventListener('click', () => { current = i; apply(); });
    bar.appendChild(b);
    return b;
  });
  document.body.appendChild(bar);

  // Number keys 0–4 switch too (ignored while typing in a field)
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
    const n = Number(e.key);
    if (e.key.length === 1 && OPTIONS[n]) { current = n; apply(); }
  });

  function apply() {
    imgs.forEach((img) => {
      img.src = OPTIONS[current].src;
      img.classList.toggle('is-new-logo', current > 0);
    });
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === current)));
    try { localStorage.setItem(KEY, String(current)); } catch (e) {}
  }
  apply();
})();
