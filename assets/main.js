(function () {
  var $ = function (s) { return document.querySelector(s); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // mobile menu
  var burger = $('#burger'), menu = $('#menu');
  function setMenu(open) { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  $('#yr').textContent = new Date().getFullYear();

  // scroll progress bar
  var bar = $('#progress'), ticking = false;
  function upd() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el, i) { el.style.setProperty('--d', (i % 3) * 0.08 + 's'); io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  // spotlight that follows the cursor on service cards
  document.querySelectorAll('.svc').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // contact form -> opens the visitor's email app (no backend needed on GitHub Pages)
  var form = $('#form'), note = $('#formNote');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ['name', 'email', 'msg'].forEach(function (k) {
      var bad = !f[k].value.trim() || (k === 'email' && !/^\S+@\S+\.\S+$/.test(f[k].value));
      f[k].classList.toggle('invalid', bad); if (bad) ok = false;
    });
    if (!ok) { note.textContent = 'Please fill in your name, a valid email and a message.'; return; }
    var body = f.msg.value.trim() + '\n\n— ' + f.name.value.trim() + ' (' + f.email.value.trim() + ')';
    window.location.href = 'mailto:mahmoudhachem.d@gmail.com?subject=' +
      encodeURIComponent('RxStack enquiry from ' + f.name.value.trim()) + '&body=' + encodeURIComponent(body);
    note.textContent = 'Opening your email app. If nothing opens, write to mahmoudhachem.d@gmail.com.';
  });

  // SMIL animations (diagrams) are not covered by the CSS reduced-motion rule
  if (reduce) document.querySelectorAll('svg').forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });
})();
