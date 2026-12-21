(function () {
  'use strict';

  var doc = document;
  var app = window.zv || {};
  var canvas = doc.getElementById('heroCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var w = 0, h = 0;
  var parts = [];
  var visible = true;

  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var count = Math.round(Math.min(78, Math.max(24, (w * h) / 24000)));
    parts = [];
    var palette = ['79,140,255', '53,224,214', '243,245,250'];
    for (var i = 0; i < count; i++) {
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.7 + 0.6,
        c: palette[Math.random() < 0.32 ? 1 : (Math.random() < 0.55 ? 0 : 2)]
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    var i, j, p, q, dx, dy, d;

    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10;
      if (p.y > h + 10) p.y = -10;
    }

    var maxDist = 125;
    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      for (j = i + 1; j < parts.length; j++) {
        q = parts[j];
        dx = p.x - q.x;
        dy = p.y - q.y;
        d = Math.sqrt(dx * dx + dy * dy);
        if (d < maxDist) {
          ctx.strokeStyle = 'rgba(120,160,255,' + ((1 - d / maxDist) * 0.26).toFixed(3) + ')';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      ctx.fillStyle = 'rgba(' + p.c + ',0.72)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (visible && !doc.hidden) draw();
    requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener('resize', function () {
    resize();
    if (app.reduce) draw();
  });

  if (app.reduce) {
    draw();
  } else {
    if ('IntersectionObserver' in window) {
      var hero = canvas.closest('.hero');
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0 }).observe(hero);
    }
    requestAnimationFrame(loop);
  }
})();
