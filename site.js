// Hero date bar (desktop): glide down to the Lodgify box and open its real calendar, so guests
// pick from actual availability. Without JavaScript the links simply jump to #book.
(function () {
  var links = document.querySelectorAll('[data-open-calendar]');
  if (!links.length) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var box = document.getElementById('lodgify-book-now-box');
      var book = document.getElementById('book');
      if (!box || !book) return;
      e.preventDefault();
      var done = false;
      function open() {
        if (done) return;
        done = true;
        var trigger = box.querySelector('[data-testid="book-now-box.date-picker.trigger"]');
        if (trigger) { trigger.click(); trigger.focus({ preventScroll: true }); }
      }
      if ('onscrollend' in window) window.addEventListener('scrollend', open, { once: true });
      setTimeout(open, reduce ? 50 : 1100);
      box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      if (history.replaceState) history.replaceState(null, '', '#book');
    });
  });
})();

// Phones and tablets: a small "Inquire" button that waits at the bottom of the screen
// once you've scrolled past the top of the page, and steps aside when the page's own
// booking section (or the Instagram "Follow along" button) is in view.
(function () {
  var btn = document.querySelector('.sticky-book');
  if (!btn) return;
  var top = document.querySelector('.hero') || document.querySelector('header.top');
  var asides = [document.getElementById('book') || document.querySelector('.g-cta'), document.querySelector('.insta .btn')]
    .filter(Boolean);
  if (!('IntersectionObserver' in window) || !top) { btn.classList.add('show'); return; }
  var pastTop = false, inView = new Set();
  function update() { btn.classList.toggle('show', pastTop && inView.size === 0); }
  new IntersectionObserver(function (e) { pastTop = !e[0].isIntersecting; update(); }).observe(top);
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) inView.add(e.target); else inView.delete(e.target); });
    update();
  });
  asides.forEach(function (el) { io.observe(el); });
})();

// Home page on phones: the header links sit behind a three-line menu button.
// Without JavaScript the links simply show, stacked, in the header.
(function () {
  var header = document.querySelector('header.top.home');
  var btn = header && header.querySelector('.menu-toggle');
  var nav = header && header.querySelector('nav');
  if (!btn || !nav) return;
  header.classList.add('has-menu');
  function set(open) {
    header.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  }
  btn.addEventListener('click', function () { set(!header.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', function (e) { if (!header.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('open')) { set(false); btn.focus(); }
  });
})();
