/* ALL Resort — Global JS | news.portobeloallresort.com */
(function () {
  'use strict';

  /* Header scroll */
  var hdr = document.getElementById('hdr');
  if (hdr) {
    window.addEventListener('scroll', function () {
      hdr.classList.toggle('s', window.scrollY > 60);
    }, { passive: true });
  }

  /* Mobile menu */
  var btn = document.querySelector('.hamburger');
  var menu = document.getElementById('mmenu');
  var close = document.querySelector('.mmenu-close');
  function openMenu() { if (menu) { menu.classList.add('open'); document.body.style.overflow = 'hidden'; } }
  function closeMenu() { if (menu) { menu.classList.remove('open'); document.body.style.overflow = ''; } }
  if (btn) btn.addEventListener('click', openMenu);
  if (close) close.addEventListener('click', closeMenu);
  if (menu) menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* Reveal on scroll */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('on'); });
  }

  /* FAQ accordion */
  document.querySelectorAll('.faq-question').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.closest('.faq-item');
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* Lead form → WhatsApp + conversão */
  document.querySelectorAll('form.lead-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = form.querySelector('[name="name"]');
      var i = form.querySelector('[name="interest"]');
      var msg = 'Olá! Me chamo ' + (n ? n.value : '') +
        '. Tenho interesse no ALL Resort Porto Belo' +
        (i && i.value ? ' — ' + i.value : '') +
        '. Podemos conversar?';
      if (typeof gtag === 'function') gtag('event', 'generate_lead', { event_category: 'Lead', event_label: 'Form Submit' });
      if (typeof fbq === 'function') fbq('track', 'Lead');
      window.open('https://wa.me/5547992103526?text=' + encodeURIComponent(msg), '_blank');
    });
  });

  /* Track WhatsApp CTA clicks */
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (typeof gtag === 'function') gtag('event', 'click', { event_category: 'WhatsApp', event_label: a.href });
      if (typeof fbq === 'function') fbq('track', 'Contact');
    });
  });

})();
