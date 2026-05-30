// ── LOADER ──
window.addEventListener('load', function () {
  setTimeout(function () {
    var l = document.getElementById('loader');
    if (l) l.classList.add('hidden');
  }, 800);
});

// ── NAVBAR SCROLL ──
var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function () {
  if (!navbar) return;
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  var btn = document.getElementById('backTop');
  if (btn) {
    if (window.scrollY > 400) btn.classList.add('show');
    else btn.classList.remove('show');
  }
  checkReveal();
});

// ── MOBILE MENU ──
function toggleMenu() {
  document.getElementById('hamburger').classList.toggle('open');
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
}

// ── BACK TO TOP ──
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── SCROLL REVEAL ──
function checkReveal() {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}
checkReveal();

// ── ACTIVE NAV LINK ──
(function () {
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(function (a) {
    var href = a.getAttribute('href').split('/').pop();
    if (href === path) a.classList.add('active');
  });
})();
