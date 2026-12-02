(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var g = document.getElementById('lights'), NS = 'http://www.w3.org/2000/svg';
  for (var i = 0; i < 22; i++) {
    var y = 70 + Math.random() * 250, half = Math.max(8, (y - 40) * 0.42);
    var c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', 150 + (Math.random() * 2 - 1) * half * 0.9);
    c.setAttribute('cy', y);
    c.setAttribute('r', 2.6);
    c.setAttribute('fill', i % 3 ? '#ffe4a0' : '#f5a69a');
    c.setAttribute('class', 'l');
    c.style.animationDelay = (-Math.random() * 2) + 's';
    g.appendChild(c);
  }

  // Tuyết rơi 
  var cv = document.getElementById('snow'), ctx = cv.getContext('2d'), flakes = [], W, H;
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
  size(); addEventListener('resize', size);
  if (!reduce) {
    var n = innerWidth < 600 ? 35 : 65;
    for (var k = 0; k < n; k++) flakes.push({
      x: Math.random() * W, y: Math.random() * H,
      r: 1 + Math.random() * 2.6, v: 0.3 + Math.random() * 0.9,
      p: Math.random() * 6.28, o: 0.3 + Math.random() * 0.5
    });
    (function frame() {
      ctx.clearRect(0, 0, W, H);
      flakes.forEach(function (f) {
        f.y += f.v; f.p += 0.012; f.x += Math.sin(f.p) * 0.4;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.28);
        ctx.fillStyle = 'rgba(255,255,255,' + f.o + ')'; ctx.fill();
      });
      requestAnimationFrame(frame);
    })();
  }

  var area = document.getElementById('letterArea'), btn = document.getElementById('openLetter'),
      card = document.getElementById('letterCard');
  btn.addEventListener('click', function () {
    var open = area.classList.toggle('opened');
    btn.setAttribute('aria-expanded', open);
    card.setAttribute('aria-hidden', !open);
    btn.textContent = open ? 'Gấp thư lại ↺' : 'Mở thư của chị ♡';
    if (open) setTimeout(function () {
      card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }, 200);
  });

  var bgm = document.getElementById('bgm'), mb = document.getElementById('music');
  mb.addEventListener('click', function () {
    if (bgm.paused) {
      bgm.volume = 0.5;
      bgm.play().then(function () {
        mb.setAttribute('aria-pressed', 'true'); mb.setAttribute('aria-label', 'Tắt nhạc');
      }).catch(function () { mb.title = 'Chưa tìm thấy music/christmas.mp3'; });
    } else {
      bgm.pause();
      mb.setAttribute('aria-pressed', 'false'); mb.setAttribute('aria-label', 'Bật nhạc');
    }
  });
})();