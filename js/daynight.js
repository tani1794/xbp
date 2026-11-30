/* ==========================================================================
   daynight.js — shared day / night switch

   - Every .daynight button is a role="switch"; aria-checked="true" = night.
   - One click switches the whole page: <html data-mode="day|night">, which
     the CSS tokens and the 3D world (de34) listen to.
   - The choice is remembered across both pages (localStorage), and applied
     before first paint by the small inline script in each page's <head>.
   - Enter / Space work natively because the switch is a <button>.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'xbp-daynight';
  var root = document.documentElement;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.daynight'));
  if (!buttons.length) return;

  function current() {
    return root.getAttribute('data-mode') === 'day' ? 'day' : 'night';
  }

  function apply(mode, animate) {
    root.setAttribute('data-mode', mode);
    buttons.forEach(function (b) {
      b.setAttribute('aria-checked', mode === 'night' ? 'true' : 'false');
      b.classList.remove('dn-to-day', 'dn-to-night');
      if (animate) {
        void b.offsetWidth; // restart the colour animation
        b.classList.add(mode === 'day' ? 'dn-to-day' : 'dn-to-night');
      }
    });
    try {
      window.dispatchEvent(new CustomEvent('xbp:mode', { detail: { mode: mode, animate: !!animate } }));
    } catch (e) { /* very old browsers: CSS still switches */ }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var next = current() === 'day' ? 'night' : 'day';
      apply(next, true);
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode */ }
    });
    b.addEventListener('animationend', function () {
      b.classList.remove('dn-to-day', 'dn-to-night');
    });
  });

  apply(current(), false);
})();
