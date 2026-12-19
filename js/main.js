(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var app = window.zv = {
    hasGsap: typeof window.gsap !== 'undefined',
    reduce: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    finePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    lenis: null
  };

  if (app.hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    gsap.defaults({ ease: 'power3.out', duration: 0.9 });
  }

  if (typeof Lenis !== 'undefined' && !app.reduce) {
    app.lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6
    });
    if (app.hasGsap) {
      app.lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { app.lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      requestAnimationFrame(function raf(t) {
        app.lenis.raf(t);
        requestAnimationFrame(raf);
      });
    }
  }

  doc.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href');
    if (!id || id.length < 2) return;
    var target = doc.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (app.lenis) {
      app.lenis.scrollTo(target, { duration: 1.5 });
    } else {
      target.scrollIntoView({ behavior: app.reduce ? 'auto' : 'smooth' });
    }
  });

  var nav = doc.getElementById('nav');
  function onScroll() {
    if (!nav) return;
    var y = window.scrollY || root.scrollTop || 0;
    nav.classList.toggle('is-scrolled', y > 40);
  }
  if (app.lenis) app.lenis.on('scroll', onScroll);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (app.hasGsap && !app.reduce) {
    var bar = doc.getElementById('progressBar');
    if (bar) {
      gsap.to(bar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4
        }
      });
    }
  }

  window.addEventListener('load', function () {
    if (app.hasGsap) ScrollTrigger.refresh();
  });
  if (doc.fonts && doc.fonts.ready) {
    doc.fonts.ready.then(function () {
      if (app.hasGsap) ScrollTrigger.refresh();
    });
  }
})();
