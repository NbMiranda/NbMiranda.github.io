/* ===== LOADER ===== */
(() => {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loader-fill');
  const txt = document.getElementById('loader-txt');
  const steps = ['booting system...', 'loading stack...', 'connecting apis...', 'deploying ui...', 'ready'];
  let p = 0, i = 0;
  const t = setInterval(() => {
    p = Math.min(100, p + Math.random() * 22 + 8);
    fill.style.width = p + '%';
    const idx = Math.min(steps.length - 1, Math.floor(p / 21));
    if (idx !== i) { i = idx; txt.textContent = steps[i]; }
    if (p >= 100) {
      clearInterval(t);
      setTimeout(() => { loader.classList.add('done'); document.body.style.overflow = ''; }, 320);
    }
  }, 190);
  document.body.style.overflow = 'hidden';
})();

/* ===== PARTICLE BACKGROUND ===== */
(() => {
  const cv = document.getElementById('bg-canvas');
  const ctx = cv.getContext('2d');
  let w, h, pts = [], mouse = { x: -9999, y: -9999 };
  const DPR = Math.min(devicePixelRatio || 1, 2);

  function resize() {
    w = cv.width = innerWidth * DPR;
    h = cv.height = innerHeight * DPR;
    cv.style.width = innerWidth + 'px';
    cv.style.height = innerHeight + 'px';
    const count = innerWidth < 700 ? 40 : 85;
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .35 * DPR, vy: (Math.random() - .5) * .35 * DPR,
      r: (Math.random() * 1.6 + .6) * DPR
    }));
  }
  addEventListener('resize', resize);
  addEventListener('mousemove', e => { mouse.x = e.clientX * DPR; mouse.y = e.clientY * DPR; });
  resize();

  const LINK = 130 * DPR, PULL = 170 * DPR;
  (function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      const dx = mouse.x - p.x, dy = mouse.y - p.y;
      const d = Math.hypot(dx, dy);
      if (d < PULL) { p.x -= dx / d * .7; p.y -= dy / d * .7; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = d < PULL ? 'rgba(255,43,43,.85)' : 'rgba(255,255,255,.35)';
      ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < LINK) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(255,43,43,${(1 - d / LINK) * .25})`;
          ctx.lineWidth = DPR * .6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  })();
})();

/* ===== TYPEWRITER ===== */
(() => {
  const el = document.getElementById('typewriter');
  const roles = [
    'Desenvolvedor Full Stack Sênior',
    'Engenheiro de IA · LangChain & LangGraph',
    'Laravel · Vue.js · Node · Python',
    'Docker · Kubernetes · CI/CD',
    'Especialista em integrações de API',
    'Projetos sob medida · gosto de desafio'
  ];
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    c += del ? -1 : 1;
    el.textContent = word.slice(0, c);
    let delay = del ? 32 : 62;
    if (!del && c === word.length) { del = true; delay = 1900; }
    else if (del && c === 0) { del = false; r = (r + 1) % roles.length; delay = 260; }
    setTimeout(tick, delay);
  })();
})();

/* ===== SCROLL: progress, nav, reveal, counters, bars ===== */
(() => {
  const bar = document.getElementById('scroll-bar');
  const nav = document.getElementById('nav');
  const links = [...document.querySelectorAll('.nav-link')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));

  function onScroll() {
    const st = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? st / max * 100 : 0) + '%';
    nav.classList.toggle('scrolled', st > 40);
    let active = -1;
    sections.forEach((s, i) => { if (s && s.offsetTop - 140 <= st) active = i; });
    links.forEach((l, i) => l.classList.toggle('active', i === active));
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      e.target.querySelectorAll('.bars i').forEach((b, k) => {
        setTimeout(() => b.style.width = b.dataset.lvl + '%', 120 + k * 110);
      });
      e.target.querySelectorAll('[data-count]').forEach(n => countUp(n));
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + 'ms';
    io.observe(el);
  });

  function countUp(n) {
    const target = +n.dataset.count;
    const dur = 1200, t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, (t - t0) / dur);
      n.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
})();

/* ===== MAGNETIC BUTTONS + CARD SPOTLIGHT ===== */
(() => {
  if (matchMedia('(hover:none)').matches) return;
  document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .32}px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });
  document.querySelectorAll('.skill-card').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();

/* ===== MOBILE MENU ===== */
(() => {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobile-menu');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    menu.classList.toggle('open');
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open'); menu.classList.remove('open');
  }));
})();

/* ===== REFLEX GAME (Canvas 2D) ===== */
(() => {
  const cv = document.getElementById('game-canvas');
  const ctx = cv.getContext('2d');
  const arena = document.getElementById('arena');
  const ov = document.getElementById('g-overlay');
  const oTitle = document.getElementById('g-otitle');
  const oText = document.getElementById('g-otext');
  const btn = document.getElementById('g-start');
  const el = {
    score: document.getElementById('g-score'),
    time: document.getElementById('g-time'),
    combo: document.getElementById('g-combo'),
    acc: document.getElementById('g-acc'),
    best: document.getElementById('g-best')
  };

  const DPR = Math.min(devicePixelRatio || 1, 2);
  let W = 0, H = 0;
  function resize() {
    const r = arena.getBoundingClientRect();
    W = cv.width = r.width * DPR;
    H = cv.height = r.height * DPR;
  }
  addEventListener('resize', resize);
  resize();

  const S = {
    running: false, score: 0, time: 30, combo: 1, hits: 0, shots: 0,
    targets: [], parts: [], floats: [], last: 0, spawnT: 0, timeAcc: 0
  };

  const best = () => +(localStorage.getItem('nm_reflex_best') || 0);
  el.best.textContent = best();

  function bump(node) { node.classList.remove('bump'); void node.offsetWidth; node.classList.add('bump'); }

  function spawn() {
    const gold = Math.random() < 0.12;
    const base = Math.min(W, H) * (gold ? 0.045 : 0.062);
    const r = base * (0.75 + Math.random() * 0.5);
    S.targets.push({
      x: r + Math.random() * (W - r * 2),
      y: r + Math.random() * (H - r * 2),
      r, gold, life: gold ? 1.15 : 1.75, max: gold ? 1.15 : 1.75, born: performance.now()
    });
  }

  function burst(x, y, color, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = (Math.random() * 4 + 1.5) * DPR;
      S.parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color, r: (Math.random() * 2.4 + 1) * DPR });
    }
  }

  function start() {
    Object.assign(S, {
      running: true, score: 0, time: 30, combo: 1, hits: 0, shots: 0,
      targets: [], parts: [], floats: [], spawnT: 0, timeAcc: 0, last: performance.now()
    });
    el.score.textContent = 0; el.time.textContent = 30; el.combo.textContent = 'x1'; el.acc.textContent = '100%';
    ov.classList.add('hidden');
    resize();
    spawn(); spawn();
    requestAnimationFrame(loop);
  }

  function end() {
    S.running = false;
    const b = best();
    const rec = S.score > b;
    if (rec) { localStorage.setItem('nm_reflex_best', S.score); el.best.textContent = S.score; }
    oTitle.textContent = rec ? 'NOVO RECORDE!' : 'FIM DE JOGO';
    const acc = S.shots ? Math.round(S.hits / S.shots * 100) : 100;
    oText.textContent = `${S.score} pontos · ${S.hits} acertos · ${acc}% de precisão. ${rec ? 'Manda esse print pro Nathan.' : 'Recorde atual: ' + best() + '. Tenta de novo.'}`;
    btn.textContent = 'JOGAR DE NOVO';
    ov.classList.remove('hidden');
  }

  function hit(e) {
    if (!S.running) return;
    const r = cv.getBoundingClientRect();
    const px = (e.clientX - r.left) * DPR, py = (e.clientY - r.top) * DPR;
    S.shots++;
    let idx = -1;
    for (let i = S.targets.length - 1; i >= 0; i--) {
      const t = S.targets[i];
      if (Math.hypot(px - t.x, py - t.y) <= t.r) { idx = i; break; }
    }
    if (idx === -1) {
      S.combo = 1;
      el.combo.textContent = 'x1';
      burst(px, py, '90,90,95', 8);
    } else {
      const t = S.targets.splice(idx, 1)[0];
      S.hits++;
      const pts = (t.gold ? 50 : 10) * S.combo;
      S.score += pts;
      S.combo = Math.min(8, S.combo + 1);
      el.score.textContent = S.score; bump(el.score);
      el.combo.textContent = 'x' + S.combo;
      burst(t.x, t.y, t.gold ? '255,176,32' : '255,43,43', t.gold ? 34 : 20);
      S.floats.push({ x: t.x, y: t.y, txt: '+' + pts, life: 1, gold: t.gold });
      if (t.gold) S.time = Math.min(60, S.time + 2);
    }
    el.acc.textContent = Math.round(S.hits / S.shots * 100) + '%';
  }
  cv.addEventListener('pointerdown', hit);

  function loop(now) {
    if (!S.running) return;
    const dt = Math.min(0.05, (now - S.last) / 1000);
    S.last = now;

    S.timeAcc += dt;
    if (S.timeAcc >= 1) {
      S.timeAcc -= 1;
      S.time--;
      el.time.textContent = S.time;
      if (S.time <= 5) bump(el.time);
      if (S.time <= 0) { render(); return end(); }
    }

    const rate = 0.62 - Math.min(0.38, (30 - S.time) * 0.012);
    S.spawnT += dt;
    if (S.spawnT >= rate && S.targets.length < 6) { S.spawnT = 0; spawn(); }

    for (let i = S.targets.length - 1; i >= 0; i--) {
      S.targets[i].life -= dt;
      if (S.targets[i].life <= 0) {
        const t = S.targets.splice(i, 1)[0];
        burst(t.x, t.y, '70,70,75', 6);
        S.combo = 1; el.combo.textContent = 'x1';
      }
    }
    for (let i = S.parts.length - 1; i >= 0; i--) {
      const p = S.parts[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.12 * DPR; p.vx *= 0.98; p.life -= dt * 1.6;
      if (p.life <= 0) S.parts.splice(i, 1);
    }
    for (let i = S.floats.length - 1; i >= 0; i--) {
      const f = S.floats[i];
      f.y -= 40 * dt * DPR; f.life -= dt * 1.3;
      if (f.life <= 0) S.floats.splice(i, 1);
    }

    render();
    requestAnimationFrame(loop);
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,.03)';
    ctx.lineWidth = 1;
    const g = 40 * DPR;
    for (let x = 0; x < W; x += g) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += g) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    for (const t of S.targets) {
      const k = t.life / t.max;
      const grow = Math.min(1, (performance.now() - t.born) / 140);
      const r = t.r * grow * (0.55 + k * 0.45);
      const c = t.gold ? '255,176,32' : '255,43,43';
      ctx.save();
      ctx.shadowBlur = 26 * DPR; ctx.shadowColor = `rgba(${c},.9)`;
      ctx.beginPath(); ctx.arc(t.x, t.y, r, 0, Math.PI * 2);
      const grad = ctx.createRadialGradient(t.x, t.y, r * 0.1, t.x, t.y, r);
      grad.addColorStop(0, `rgba(${c},.95)`);
      grad.addColorStop(1, `rgba(${c},.15)`);
      ctx.fillStyle = grad; ctx.fill();
      ctx.restore();
      ctx.beginPath(); ctx.arc(t.x, t.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${c},.95)`; ctx.lineWidth = 2 * DPR; ctx.stroke();
      ctx.beginPath(); ctx.arc(t.x, t.y, r * 1.35, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k);
      ctx.strokeStyle = `rgba(${c},.45)`; ctx.lineWidth = 2 * DPR; ctx.stroke();
      ctx.beginPath(); ctx.arc(t.x, t.y, r * 0.22, 0, Math.PI * 2);
      ctx.fillStyle = '#fff'; ctx.fill();
    }

    for (const p of S.parts) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${p.color})`; ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.textAlign = 'center';
    ctx.font = `700 ${16 * DPR}px 'JetBrains Mono',monospace`;
    for (const f of S.floats) {
      ctx.globalAlpha = Math.max(0, f.life);
      ctx.fillStyle = f.gold ? '#ffb020' : '#fff';
      ctx.fillText(f.txt, f.x, f.y);
    }
    ctx.globalAlpha = 1;
  }

  btn.addEventListener('click', start);
})();

/* ===== FORM UX ===== */
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', () => {
    const b = form.querySelector('button[type=submit]');
    b.innerHTML = 'Enviando...';
    b.disabled = true;
  });
})();

document.getElementById('year').textContent = new Date().getFullYear();
