(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var app = window.zv || {};
  var loader = doc.getElementById('loader');
  var introPlayed = false;

  function heroIntro() {
    if (introPlayed || !app.hasGsap || app.reduce) return;
    introPlayed = true;

    var tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero__kicker', { y: 24, opacity: 0, duration: 0.8 }, 0.1)
      .from('.hero__word', { yPercent: 114, duration: 1.3, stagger: 0.13, ease: 'expo.out' }, 0.15)
      .from('.hero__sub', { y: 28, opacity: 0, duration: 0.9 }, 0.55)
      .from('.hero__actions .btn', { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.68)
      .from('.hero__photo', { yPercent: 16, opacity: 0, duration: 1.5, ease: 'power3.out' }, 0.3)
      .from('.hero__photo img', { scale: 1.14, duration: 1.9, ease: 'power3.out' }, 0.3)
      .from('.hero__ring', { scale: 0, opacity: 0, duration: 1, ease: 'back.out(1.6)' }, 0.95)
      .from('.hero__tag', { y: 16, opacity: 0, duration: 0.7, stagger: 0.1 }, 1.05)
      .from('.hero__foot', { y: 14, opacity: 0, duration: 0.8 }, 1.1)
      .from('.ticker', { opacity: 0, duration: 0.8 }, 1.05);
  }

  function runLoader() {
    if (!loader) { heroIntro(); return; }
    if (!app.hasGsap || app.reduce) {
      loader.classList.add('is-done');
      return;
    }

    if (app.lenis) app.lenis.stop();
    root.classList.add('is-loading');

    var chars = [];
    Array.prototype.forEach.call(loader.querySelectorAll('.loader__line > span'), function (el) {
      var text = el.textContent || '';
      el.textContent = '';
      text.split('').forEach(function (ch) {
        var s = doc.createElement('span');
        s.className = 'loader__char';
        s.textContent = ch;
        el.appendChild(s);
        chars.push(s);
      });
    });

    var countEl = loader.querySelector('.loader__count');
    var counter = { v: 0 };

    gsap.set(chars, { yPercent: 112 });
    gsap.set(loader.querySelectorAll('.loader__top > *, .loader__bottom'), { opacity: 0 });

    var tl = gsap.timeline({
      onComplete: function () {
        loader.classList.add('is-done');
        root.classList.remove('is-loading');
        if (app.lenis) app.lenis.start();
        if (app.hasGsap) ScrollTrigger.refresh();
      }
    });

    tl.to('.loader__top > *, .loader__bottom', { opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }, 0)
      .to(chars, { yPercent: 0, duration: 0.9, stagger: 0.035, ease: 'power4.out' }, 0.05)
      .to(counter, {
        v: 100,
        duration: 1.05,
        ease: 'power2.inOut',
        onUpdate: function () {
          if (countEl) countEl.textContent = String(Math.round(counter.v)).padStart(3, '0');
        }
      }, 0.2)
      .to(chars, { yPercent: -112, duration: 0.6, stagger: 0.02, ease: 'power3.in' }, '+=0.15')
      .to('.loader__top, .loader__bottom', { opacity: 0, y: -20, duration: 0.4, stagger: 0.05, ease: 'power2.in' }, '<')
      .to(loader, {
        yPercent: -100,
        duration: 0.95,
        ease: 'expo.inOut',
        onStart: heroIntro
      }, '-=0.2');
  }

  runLoader();
})();
