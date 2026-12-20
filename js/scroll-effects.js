(function () {
  'use strict';

  var doc = document;
  var app = window.zv || {};
  if (!app.hasGsap || app.reduce) return;

  gsap.utils.toArray('.section__head').forEach(function (head) {
    gsap.from(head, {
      y: 24, opacity: 0, duration: 0.9,
      scrollTrigger: { trigger: head, start: 'top 88%' }
    });
    var rule = head.querySelector('.section__rule');
    if (rule) {
      gsap.from(rule, {
        scaleX: 0, duration: 1.2, ease: 'power3.inOut',
        scrollTrigger: { trigger: head, start: 'top 88%' }
      });
    }
  });

  gsap.to('.hero__copy', {
    yPercent: -10, opacity: 0.2, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero__visual', {
    yPercent: 10, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  var aboutText = doc.getElementById('aboutText');
  if (aboutText && window.SplitText) {
    try {
      var split = new SplitText(aboutText, { type: 'words' });
      gsap.fromTo(split.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: aboutText,
            start: 'top 82%',
            end: 'bottom 55%',
            scrub: 0.4
          }
        }
      );
    } catch (err) {}
  }
  gsap.from('.about__facts div', {
    y: 22, opacity: 0, duration: 0.7, stagger: 0.09,
    scrollTrigger: { trigger: '.about__facts', start: 'top 85%' }
  });

  gsap.from('.skill-row', {
    y: 48, opacity: 0, duration: 0.9, stagger: 0.09,
    scrollTrigger: { trigger: '.skills__list', start: 'top 82%' }
  });

  gsap.from('.exp-card', {
    y: 70, opacity: 0, duration: 1.1,
    scrollTrigger: { trigger: '.exp-card', start: 'top 85%' }
  });
  gsap.from('.exp-card__period, .exp-card__role, .exp-card__company', {
    y: 26, opacity: 0, duration: 0.8, stagger: 0.1,
    scrollTrigger: { trigger: '.exp-card', start: 'top 78%' }
  });
  gsap.from('.exp-card__list li', {
    x: -26, opacity: 0, duration: 0.8, stagger: 0.12,
    scrollTrigger: { trigger: '.exp-card__list', start: 'top 85%' }
  });
  gsap.to('.exp__year', {
    yPercent: -28, ease: 'none',
    scrollTrigger: { trigger: '.exp__wrap', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  gsap.utils.toArray('.project').forEach(function (project) {
    gsap.from(project, {
      y: 80, opacity: 0, duration: 1.1,
      scrollTrigger: { trigger: project, start: 'top 88%' }
    });
  });

  if (window.matchMedia('(min-width: 961px)').matches) {
    var cards = gsap.utils.toArray('.project__card');
    cards.forEach(function (card, i) {
      var nextProject = cards[i + 1] ? cards[i + 1].closest('.project') : null;
      if (!nextProject) return;
      gsap.to(card, {
        scale: 0.93,
        opacity: 0.45,
        ease: 'none',
        scrollTrigger: {
          trigger: nextProject,
          start: 'top 90%',
          end: 'top 20%',
          scrub: true
        }
      });
    });
  }

  gsap.from('.edu-card', {
    y: 60, opacity: 0, duration: 1, stagger: 0.14,
    scrollTrigger: { trigger: '.edu__grid', start: 'top 85%' }
  });

  gsap.from('.contact__line > span', {
    yPercent: 112, duration: 1.2, stagger: 0.12, ease: 'expo.out',
    scrollTrigger: { trigger: '.contact__title', start: 'top 84%' }
  });
  gsap.from('.contact__mail', {
    y: 36, opacity: 0, duration: 0.9,
    scrollTrigger: { trigger: '.contact__mail', start: 'top 90%' }
  });
  gsap.from('.contact-item', {
    y: 36, opacity: 0, duration: 0.8, stagger: 0.1,
    scrollTrigger: { trigger: '.contact__grid', start: 'top 90%' }
  });
  gsap.from('.footer', {
    opacity: 0, y: 16, duration: 0.8,
    scrollTrigger: { trigger: '.footer', start: 'top 96%' }
  });

  if (!app.finePointer) return;
  var hero = doc.querySelector('.hero');
  var photo = doc.querySelector('.hero__photo');
  if (!hero || !photo) return;
  var px = gsap.quickTo(photo, 'x', { duration: 1.1, ease: 'power3' });
  var py = gsap.quickTo(photo, 'y', { duration: 1.1, ease: 'power3' });
  hero.addEventListener('mousemove', function (e) {
    var r = hero.getBoundingClientRect();
    var dx = (e.clientX - r.left) / r.width - 0.5;
    var dy = (e.clientY - r.top) / r.height - 0.5;
    px(dx * 22);
    py(dy * 16);
  }, { passive: true });
})();
