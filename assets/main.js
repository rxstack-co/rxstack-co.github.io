(function () {
  var $ = function (s) { return document.querySelector(s); };
  var burger = $('#burger'), menu = $('#menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  $('#yr').textContent = new Date().getFullYear();

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el, i) { el.style.setProperty('--d', (i % 3) * 0.08 + 's'); io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // SMIL animation in the hero diagram isn't covered by CSS reduced-motion rules
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var s = document.querySelector('.loop svg');
    if (s && s.pauseAnimations) s.pauseAnimations();
  }
})();
