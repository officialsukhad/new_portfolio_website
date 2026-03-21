/* =============================================
   DEVTOOLS PROTECTION
   Blocks: right-click, F12, Ctrl/Cmd+Shift+I/J/C/K/U/S,
           Ctrl+U (view-source), size-change detection
============================================= */
(function () {

  /* --- Warning overlay (injected once) --- */
  const overlay = document.createElement('div');
  overlay.id = '__dt_warn';
  overlay.innerHTML = `
    <div style="
      position:fixed;inset:0;z-index:2147483647;
      background:rgba(8,5,5,0.97);
      display:flex;flex-direction:column;align-items:center;justify-content:center;
      font-family:'JetBrains Mono',monospace;
      gap:1.2rem;opacity:0;pointer-events:none;
      transition:opacity 0.25s ease;
    " id="__dt_inner">
      <div style="
        width:72px;height:72px;border-radius:50%;
        background:rgba(239,68,68,0.12);
        border:2px solid #ef4444;
        display:flex;align-items:center;justify-content:center;
        font-size:2rem;
        box-shadow:0 0 40px rgba(239,68,68,0.3);
      ">&#x26D4;</div>
      <p style="
        font-size:1.15rem;font-weight:700;
        color:#ef4444;letter-spacing:0.06em;
        text-transform:uppercase;margin:0;
        text-shadow:0 0 20px rgba(239,68,68,0.6);
      ">Access Denied</p>
      <p style="
        font-size:0.78rem;color:#9ca3af;
        letter-spacing:0.04em;margin:0;text-align:center;
        max-width:340px;line-height:1.7;
      ">Developer tools are disabled on this site.<br>Inspection, debugging and source viewing<br>are not permitted.</p>
      <div style="
        margin-top:0.5rem;padding:0.5rem 1.2rem;
        border:1px solid rgba(239,68,68,0.3);
        border-radius:8px;
        font-size:0.7rem;color:#ef4444;
        letter-spacing:0.1em;
      ">&#x25CF; PROTECTED ENVIRONMENT</div>
    </div>
  `;
  document.documentElement.appendChild(overlay);

  const inner = () => document.getElementById('__dt_inner');

  function showWarning() {
    const el = inner();
    if (!el) return;
    el.style.pointerEvents = 'all';
    el.style.opacity = '1';
    // Auto-hide after 3s
    clearTimeout(el._t);
    el._t = setTimeout(hideWarning, 3000);
  }

  function hideWarning() {
    const el = inner();
    if (!el) return;
    el.style.opacity = '0';
    setTimeout(() => { el.style.pointerEvents = 'none'; }, 260);
  }

  /* --- Block right-click context menu --- */
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    showWarning();
  });

  /* --- Block keyboard shortcuts (case-insensitive) --- */
  document.addEventListener('keydown', function (e) {
    const key = e.key.toLowerCase();           // normalise case
    const ctrl = e.ctrlKey || e.metaKey;       // Ctrl on Win/Linux, Cmd on Mac
    const shift = e.shiftKey;

    // F12
    if (key === 'f12') { e.preventDefault(); showWarning(); return; }

    // Ctrl+Shift+I / J / C / K (DevTools panels)
    if (ctrl && shift && ['i','j','c','k'].includes(key)) {
      e.preventDefault(); showWarning(); return;
    }

    // Ctrl+U (view-source)
    if (ctrl && !shift && key === 'u') {
      e.preventDefault(); showWarning(); return;
    }

    // Ctrl+S (save page)
    if (ctrl && !shift && key === 's') {
      e.preventDefault(); showWarning(); return;
    }

    // Ctrl+Shift+U (Linux Firefox DevTools toggle)
    if (ctrl && shift && key === 'u') {
      e.preventDefault(); showWarning(); return;
    }
  }, true); // capture phase — fires before anything else

  /* --- DevTools size-change detection --- */
  // When DevTools docks to the side/bottom, window inner dimensions shrink.
  const THRESHOLD = 160;
  let _open = false;

  function checkSize() {
    const widthDiff  = window.outerWidth  - window.innerWidth;
    const heightDiff = window.outerHeight - window.innerHeight;
    const open = widthDiff > THRESHOLD || heightDiff > THRESHOLD;
    if (open && !_open) { _open = true; showWarning(); }
    if (!open && _open) { _open = false; hideWarning(); }
  }

  setInterval(checkSize, 800);
  window.addEventListener('resize', checkSize);

  /* --- Disable text selection (makes source harder to scrape visually) --- */
  document.addEventListener('selectstart', function (e) {
    // Allow selection inside inputs / textareas
    if (['INPUT','TEXTAREA'].includes(e.target.tagName)) return;
    e.preventDefault();
  });

})();

/* =============================================
   CUSTOM CURSOR
============================================= */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animateCursor() {
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

/* =============================================
   NAV — Scroll effect
============================================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* =============================================
   MOBILE NAV — Open / Close
============================================= */
document.getElementById('nav-menu').addEventListener('click', () => {
  document.getElementById('nav-overlay').classList.add('open');
});
document.getElementById('nav-close').addEventListener('click', closeNav);

function closeNav() {
  document.getElementById('nav-overlay').classList.remove('open');
}

/* =============================================
   TYPED TEXT — Hero headline rotator
============================================= */
const phrases = [
  'I build backend systems.',
  'I deploy on Linux.',
  'I write production code.',
  'I manage infrastructure.',
  'I automate everything.',
];
let pi = 0, ci = 0, deleting = false, typed = '';
const typedEl = document.getElementById('typed');

function typeLoop() {
  const phrase = phrases[pi];
  if (!deleting) {
    typed = phrase.slice(0, ++ci);
    if (ci === phrase.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typed = phrase.slice(0, --ci);
    if (ci === 0) {
      deleting = false;
      pi = (pi + 1) % phrases.length;
    }
  }
  typedEl.textContent = typed;
  setTimeout(typeLoop, deleting ? 50 : 80);
}
typeLoop();

/* =============================================
   UPTIME COUNTER — Status card
============================================= */
const startDate = new Date('2023-01-01');
function updateUptime() {
  const days = Math.floor((Date.now() - startDate) / 86400000);
  document.getElementById('uptime').textContent = days + 'd+';
}
updateUptime();

/* =============================================
   CANVAS PARTICLE BACKGROUND
============================================= */
(function () {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Spawn particles — capped for performance on smaller screens
  const N = Math.min(80, Math.floor(window.innerWidth / 20));
  for (let i = 0; i < N; i++) {
    particles.push({
      x:  Math.random() * W,
      y:  Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r:  Math.random() * 1.5 + 0.3,
      a:  Math.random() * 0.5 + 0.1,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Move & wrap particles
    for (let p of particles) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99,210,190,${p.a})`;
      ctx.fill();
    }

    // Draw connecting lines between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99,210,190,${0.06 * (1 - dist / 130)})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* =============================================
   SCROLL REVEAL — Intersection Observer
============================================= */
const reveals   = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(r => revealObs.observe(r));

/* =============================================
   TERMINAL — Animated typing on scroll-in
============================================= */
const terminalLines = [
  { type: 'cmd', prompt: 'sukhad@server:~$', cmd: 'whoami' },
  { type: 'out', text: '<span class="t-key">name:</span>        <span class="t-val">Sukhad Sahay</span>' },
  { type: 'out', text: '<span class="t-key">username:</span>    <span class="t-val">officialsukhad</span>' },
  { type: 'out', text: '<span class="t-key">role:</span>        <span class="t-val">Full-Stack Developer & Systems Engineer</span>' },
  { type: 'spacer' },
  { type: 'cmd', prompt: 'sukhad@server:~$', cmd: 'cat skills.json | grep -i "core"' },
  { type: 'out', text: '<span class="t-key">"languages"</span>: <span class="t-val">["Python", "C++", "JavaScript", "Bash"]</span>' },
  { type: 'out', text: '<span class="t-key">"backend"</span>:   <span class="t-val">["Flask", "Node.js", "REST APIs", "MySQL"]</span>' },
  { type: 'out', text: '<span class="t-key">"infra"</span>:     <span class="t-val">["Linux", "Nginx", "Cloudflare", "SSL", "VPS"]</span>' },
  { type: 'spacer' },
  { type: 'cmd', prompt: 'sukhad@server:~$', cmd: 'systemctl status mindset' },
  { type: 'out', text: '● mindset.service — <span class="t-success">Systems First Engineering</span>' },
  { type: 'out', text: '   Loaded: loaded  Active: <span class="t-success">active (running)</span>' },
  { type: 'out', text: '   Motto: <span class="t-comment">"Ship it. Iterate. Make it bulletproof."</span>' },
  { type: 'spacer' },
  { type: 'cmd', prompt: 'sukhad@server:~$', cmd: 'ping me@sukhad.online' },
  { type: 'out', text: '<span class="t-success">PING sukhad.online: 0ms — Available for new projects</span>' },
];

function buildTerminal() {
  const body = document.getElementById('terminal-body');
  let li = 0;

  function addLine() {
    if (li >= terminalLines.length) return;
    const l   = terminalLines[li++];
    const div = document.createElement('div');

    if (l.type === 'spacer') {
      div.className = 't-spacer';
    } else if (l.type === 'cmd') {
      div.className = 't-line';
      div.innerHTML = `<span class="t-prompt">${l.prompt}</span> <span class="t-cmd">${l.cmd}</span>`;
    } else {
      div.className = 't-line t-out';
      div.innerHTML = l.text;
    }

    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    setTimeout(addLine, l.type === 'cmd' ? 250 : 80);
  }
  addLine();
}

// Trigger the terminal animation only once, when scrolled into view
let terminalDone = false;
const terminalObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !terminalDone) {
      terminalDone = true;
      buildTerminal();
    }
  });
}, { threshold: 0.3 });
terminalObs.observe(document.getElementById('terminal-section'));

/* =============================================
   CONTACT FORM — Frontend submission handler
============================================= */
document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const status = document.getElementById('form-status');
  status.style.display = 'block';
  this.reset();
  setTimeout(() => { status.style.display = 'none'; }, 4000);
});
