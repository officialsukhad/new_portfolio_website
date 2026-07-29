// =========================================================
// Footer year
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// Terminal typing effect
// =========================================================
const terminalLines = [
  { html: '<span class="k">$</span> whoami\n' },
  { html: 'name:   <span class="v">Jordan Lee</span>\n' },
  { html: 'role:   <span class="v">Software Engineer</span>\n' },
  { html: 'stack:  <span class="v">Go, TypeScript, Postgres</span>\n' },
  { html: 'based:  <span class="v">Austin, TX</span>\n' },
  { html: 'status: <span class="ok">available for work</span>\n\n' },
  { html: '<span class="k">$</span> ' }
];

const terminalOutput = document.getElementById('terminalOutput');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeTerminal() {
  if (prefersReducedMotion) {
    terminalOutput.innerHTML = terminalLines.map(l => l.html).join('');
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  let builtHTML = '';

  function typeNext() {
    if (lineIndex >= terminalLines.length) return;

    const currentLine = terminalLines[lineIndex].html;
    // Type by revealing plain text but we need to respect HTML tags,
    // so type the raw string char by char (safe here since content is authored, not user input).
    if (charIndex <= currentLine.length) {
      terminalOutput.innerHTML = builtHTML + currentLine.slice(0, charIndex);
      charIndex++;
      setTimeout(typeNext, currentLine[charIndex] === undefined ? 0 : 14);
    } else {
      builtHTML += currentLine;
      lineIndex++;
      charIndex = 0;
      setTimeout(typeNext, 220);
    }
  }
  typeNext();
}

typeTerminal();

// =========================================================
// Scroll reveal for sections
// =========================================================
const revealTargets = document.querySelectorAll('.section');
revealTargets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}

// =========================================================
// Command palette
// =========================================================
const paletteOverlay = document.getElementById('paletteOverlay');
const paletteInput = document.getElementById('paletteInput');
const paletteList = document.getElementById('paletteList');
const paletteTrigger = document.getElementById('paletteTrigger');

const commands = [
  { label: 'Go to top', hint: 'section', action: () => scrollToId('top') },
  { label: 'About', hint: 'section', action: () => scrollToId('about') },
  { label: 'Work / Projects', hint: 'section', action: () => scrollToId('work') },
  { label: 'Skills', hint: 'section', action: () => scrollToId('skills') },
  { label: 'Experience', hint: 'section', action: () => scrollToId('experience') },
  { label: 'Contact', hint: 'section', action: () => scrollToId('contact') },
  { label: 'Email Jordan', hint: 'mailto', action: () => location.href = 'mailto:jordan@example.com' },
  { label: 'Open GitHub', hint: 'external', action: () => window.open('#', '_blank') },
  { label: 'Open LinkedIn', hint: 'external', action: () => window.open('#', '_blank') },
];

let filtered = commands.slice();
let activeIndex = 0;

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
}

function renderPalette() {
  paletteList.innerHTML = '';
  filtered.forEach((cmd, i) => {
    const li = document.createElement('li');
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', i === activeIndex ? 'true' : 'false');
    li.innerHTML = `<span class="p-label">${cmd.label}</span><span class="p-hint">${cmd.hint}</span>`;
    li.addEventListener('click', () => runCommand(i));
    li.addEventListener('mousemove', () => {
      if (activeIndex !== i) { activeIndex = i; renderPalette(); }
    });
    paletteList.appendChild(li);
  });
}

function runCommand(i) {
  const cmd = filtered[i];
  if (!cmd) return;
  closePalette();
  cmd.action();
}

function openPalette() {
  paletteOverlay.hidden = false;
  paletteInput.value = '';
  filtered = commands.slice();
  activeIndex = 0;
  renderPalette();
  requestAnimationFrame(() => paletteInput.focus());
  document.body.style.overflow = 'hidden';
}

function closePalette() {
  paletteOverlay.hidden = true;
  document.body.style.overflow = '';
  paletteTrigger.focus();
}

paletteTrigger.addEventListener('click', openPalette);

paletteOverlay.addEventListener('click', (e) => {
  if (e.target === paletteOverlay) closePalette();
});

document.addEventListener('keydown', (e) => {
  const isTypingField = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);

  if (e.key === '/' && !isTypingField) {
    e.preventDefault();
    openPalette();
    return;
  }

  if (!paletteOverlay.hidden) {
    if (e.key === 'Escape') { closePalette(); }
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = Math.min(activeIndex + 1, filtered.length - 1);
      renderPalette();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
      renderPalette();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(activeIndex);
    }
  }
});

paletteInput.addEventListener('input', () => {
  const q = paletteInput.value.toLowerCase();
  filtered = commands.filter(c => c.label.toLowerCase().includes(q));
  activeIndex = 0;
  renderPalette();
});
