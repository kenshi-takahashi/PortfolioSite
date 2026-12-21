(function () {
  'use strict';

  var doc = document;
  var app = window.zv || {};
  if (!app.finePointer || !app.hasGsap || app.reduce) return;

  var cursor = doc.querySelector('.cursor');
  if (cursor) {
    var cDot = cursor.querySelector('.cursor__dot');
    var cRing = cursor.querySelector('.cursor__ring');
    gsap.set([cDot, cRing], { x: -100, y: -100 });
    var dotX = gsap.quickTo(cDot, 'x', { duration: 0.1, ease: 'power3' });
    var dotY = gsap.quickTo(cDot, 'y', { duration: 0.1, ease: 'power3' });
    var ringX = gsap.quickTo(cRing, 'x', { duration: 0.45, ease: 'power3' });
    var ringY = gsap.quickTo(cRing, 'y', { duration: 0.45, ease: 'power3' });

    window.addEventListener('mousemove', function (e) {
      dotX(e.clientX); dotY(e.clientY);
      ringX(e.clientX); ringY(e.clientY);
    }, { passive: true });

    doc.addEventListener('mouseover', function (e) {
      var t = e.target.closest ? e.target.closest('a, button, .skill-row, .edu-card') : null;
      cursor.classList.toggle('is-hover', !!t);
    });
    doc.addEventListener('mouseleave', function () {
      gsap.to([cDot, cRing], { opacity: 0, duration: 0.2 });
    });
    doc.addEventListener('mouseenter', function () {
      gsap.to([cDot, cRing], { opacity: 1, duration: 0.2 });
    });
  }

  gsap.utils.toArray('.btn, .magnetic, .nav__cta').forEach(function (el) {
    var xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    var yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.45);
    });
    el.addEventListener('mouseleave', function () {
      xTo(0); yTo(0);
    });
  });
})();
