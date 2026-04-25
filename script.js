/* =============================================
   D&D TERMINAL — SCRIPT.JS
   ============================================= */

/* ─────────────────────────────────────────────
   CONFIGURAÇÃO — EDITE AQUI
   ───────────────────────────────────────────── */

const CONFIG = {
  typeSpeed: 18,        // ms por caractere (menor = mais rápido)
  fastTypeSpeed: 6,     // ms para linhas rápidas
  lineDelay: 120,       // delay entre linhas normais
  sectionDelay: 800,    // delay entre seções/anos
  yearPauseDelay: 1400, // pausa dramática entre anos
  scrollDelay: 60,      // frequência do auto-scroll
};

/* ─────────────────────────────────────────────
   ASCII ART — EDITE O CONTEÚDO AQUI
   ───────────────────────────────────────────── */
const ASCII_ART = `
██████╗  █████╗ ██╗   ██╗██╗
██╔══██╗██╔══██╗██║   ██║██║
██║  ██║███████║██║   ██║██║  
██║  ██║██╔══██║╚██╗ ██╔╝██║  
██████╔╝██║  ██║ ╚████╔╝ ██║
╚═════╝ ╚═╝  ╚═╝  ╚═══╝  ╚═╝

███████╗    ██████╗ ███████╗██████╗ ███████╗
██╔════╝    ██╔══██╗██╔════╝██╔══██╗██╔════╝
█████╗      ██║  ██║█████╗  ██████╔╝███████╗
██╔══╝      ██║  ██║██╔══╝  ██╔══██╗╚════██║
███████╗    ██████╔╝███████╗██████╔╝███████║
╚══════╝    ╚═════╝ ╚══════╝╚═════╝ ╚══════╝

           ❤  4  E V E R  ❤`;

/* ─────────────────────────────────────────────
   TEXTO FINAL — EDITE AQUI
   ───────────────────────────────────────────── */
const FINAL_MESSAGE = [
  "",
  "Debs,",
  "",
  "Desde o primeiro momento que passei com você",
  "percebi que você é a biblioteca mais importante do meu sitema.",
  "Sem você, meu mundo seria um código cheio de erros e bugs sem solução.",
  "",
  "Você é a melhor coisa que já aconteceu na minha vida.",
  "",
  "Está pronta para mais um ano de atualizações, patches e novas funcionalidades?",
  "Essa câmera vai ser nosso terminal, capturando todos os logs, prints e momentos incríveis que ainda vamos viver juntos.",
  "",
  "Feliz aniversário, meu amor.",
  "",
  "                              — Davi ♥",
  "",
];

/* ─────────────────────────────────────────────
   LOGS DE BOOT
   ───────────────────────────────────────────── */
const BOOT_LOGS = [
  { text: "initializing memory modules...",       cls: "line-dim",        delay: 0   },
  { text: "loading shared experiences...",         cls: "line-dim",        delay: 200 },
  { text: "downloading love libraries...",         cls: "line-dim",        delay: 180 },
  { text: "[OK] emotional_core.dll loaded",        cls: "line-green",      delay: 120 },
  { text: "[OK] heart_sync.exe running",           cls: "line-green",      delay: 80  },
  { text: "[OK] memory_bank initialized",          cls: "line-green",      delay: 80  },
  { text: "checking system integrity...",          cls: "line-dim",        delay: 300 },
  { text: "no errors detected.",                   cls: "line-green-soft", delay: 200 },
];

/* ─────────────────────────────────────────────
   LOGS INTERMEDIÁRIOS (fillers entre seções)
   ───────────────────────────────────────────── */
const FILLER_LOGS = [
  ["syncing emotional timeline...",    "compiling moments...",          "checksum: complete"],
  ["restoring cached memories...",     "fragment recovery: 100%",       "stability check: stable"],
  ["rebuilding shared history...",     "cross-referencing heartbeats..","no conflicts found"],
  ["loading next memory block...",     "decompressing feelings...",     "render queue: ready"],
];

/* ─────────────────────────────────────────────
   NARRATIVA POR ANO
   EDITE: text, type (log/story), cls (cor)
   ───────────────────────────────────────────── */
const YEARS = [
  {
    label: "YEAR ONE",
    lines: [
      { text: "// When i met you", cls: "line-dim" },
      { text: "" },
      { text: "01.01 — first contact registered.", cls: "line-bright" },
      { text: "subject: Debs. status: unknown. potential: infinite." },
      { text: "" },
      { text: "SYSTEM ERROR. heart API: instable." },
      { text: "novo processo iniciado: querer te conhecer." },
      { text: "" },
      { text: "primeiro sorriso capturado.", cls: "line-bright" },
      { text: "arquivo salvo em: /core/moments/unforgettable/" },
      { text: "" },
      { text: "WARNING: esta memória não pode ser deletada.", cls: "line-warn" },
    ],
    images: [
      { file: "assets/year1_1.jpg", x: "5%",  y: "10%", delay: 3000  },
      { file: "assets/year1_2.jpg", x: "55%", y: "20%", delay: 7000  },
      { file: "assets/year1_3.jpg", x: "10%", y: "55%", delay: 12000 },
      { file: "assets/year1_4.jpg", x: "60%", y: "50%", delay: 17000 },
      { file: "assets/year1_5.jpg", x: "30%", y: "70%", delay: 22000 },
    ],
  },
  {
    label: "YEAR TWO",
    lines: [
      { text: "// What we built", cls: "line-dim" },
      { text: "" },
      { text: "database de memórias: crescendo.", cls: "line-bright" },
      { text: "entradas novas a cada dia." },
      { text: "" },
      { text: "aprendendo: seus gostos. suas palavras." },
      { text: "aprendendo: a forma como você ri." },
      { text: "" },
      { text: "module: 'confiar' — operation succeded.", cls: "line-green" },
      { text: "module: 'se perder junto' — operation succeded.", cls: "line-green" },
      { text: "" },
      { text: "log: a gente não precisava de mapas." },
      { text: "qualquer lugar contigo já era destino." },
    ],
    images: [
      { file: "assets/year2_1.jpg", x: "60%", y: "5%",  delay: 2000  },
      { file: "assets/year2_2.jpg", x: "5%",  y: "30%", delay: 6000  },
      { file: "assets/year2_3.jpg", x: "50%", y: "45%", delay: 10000 },
      { file: "assets/year2_4.jpg", x: "15%", y: "65%", delay: 15000 },
      { file: "assets/year2_5.jpg", x: "65%", y: "60%", delay: 20000 },
    ],
  },
  {
    label: "YEAR THREE",
    lines: [
      { text: "// What we are now", cls: "line-dim" },
      { text: "" },
      { text: "runtime: 3 anos, 0 erros fatais.", cls: "line-bright" },
      { text: "" },
      { text: "atualização do sistema: amor versão 3.0" },
      { text: "changelog: mais profundo. mais tranquilo." },
      { text: "           mais certeza. mais lar." },
      { text: "" },
      { text: "processo: 'ser feliz contigo' — prioridade máxima.", cls: "line-green" },
      { text: "" },
      { text: "scan completo: nenhuma parte de mim" },
      { text: "que não tenha sido tocada por você." },
      { text: "" },
      { text: "[SUCCESS] você é a melhor coisa que roda nessa máquina.", cls: "line-green" },
    ],
    images: [
      { file: "assets/year3_1.jpg", x: "5%",  y: "5%",  delay: 2500  },
      { file: "assets/year3_2.jpg", x: "55%", y: "10%", delay: 6000  },
      { file: "assets/year3_3.jpg", x: "20%", y: "50%", delay: 10000 },
      { file: "assets/year3_4.jpg", x: "60%", y: "55%", delay: 15000 },
      { file: "assets/year3_5.jpg", x: "5%",  y: "70%", delay: 20000 },
    ],
  },
];

/* ─────────────────────────────────────────────
   ENGINE
   ───────────────────────────────────────────── */

const output        = document.getElementById('output');
const promptSymbol  = document.getElementById('prompt-symbol');
const mainCursor    = document.getElementById('main-cursor');
const imageOverlay  = document.getElementById('image-overlay');
const terminal      = document.getElementById('terminal');

let activeImages = [];

/* Utility: sleep */
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* Auto-scroll to bottom */
function scrollBottom() {
  terminal.scrollTop = terminal.scrollHeight;
}

/* Append a line element */
function appendLine(text = '', cls = '') {
  const el = document.createElement('span');
  el.className = 'line' + (cls ? ' ' + cls : '');
  if (!text) el.classList.add('line-empty');
  el.textContent = text;
  output.appendChild(el);
  scrollBottom();
  return el;
}

/* Typewriter effect on a single element */
async function typewrite(el, text, speed = CONFIG.typeSpeed) {
  el.textContent = '';
  el.style.opacity = 1;
  for (let i = 0; i < text.length; i++) {
    el.textContent += text[i];
    scrollBottom();
    await sleep(speed);
  }
}

/* Print a line with typewriter */
async function printLine(text = '', cls = '', speed = CONFIG.typeSpeed, instantDelay = 0) {
  const el = appendLine('', cls);
  if (instantDelay) await sleep(instantDelay);
  await typewrite(el, text, speed);
  await sleep(CONFIG.lineDelay);
  scrollBottom();
  return el;
}

/* Print multiple dots animating */
async function animateDots(el, times = 6, interval = 400) {
  for (let i = 0; i < times; i++) {
    el.textContent = el.textContent.replace(/\.+$/, '') + '.'.repeat((i % 3) + 1);
    await sleep(interval);
  }
}

/* Progress bar */
async function showProgressBar(label = '', duration = 1800) {
  const container = document.createElement('div');
  container.className = 'progress-container';

  const barOuter = document.createElement('div');
  barOuter.className = 'progress-bar-outer';
  const barInner = document.createElement('div');
  barInner.className = 'progress-bar-inner';
  barOuter.appendChild(barInner);

  const lbl = document.createElement('span');
  lbl.className = 'progress-label';
  lbl.textContent = '0%';

  if (label) {
    const lblTxt = document.createElement('span');
    lblTxt.className = 'line-dim';
    lblTxt.style.marginRight = '6px';
    lblTxt.textContent = label;
    container.appendChild(lblTxt);
  }
  container.appendChild(barOuter);
  container.appendChild(lbl);
  output.appendChild(container);
  scrollBottom();

  const steps = 40;
  const stepTime = duration / steps;
  for (let i = 1; i <= steps; i++) {
    const pct = Math.round((i / steps) * 100);
    barInner.style.width = pct + '%';
    lbl.textContent = pct + '%';
    scrollBottom();
    await sleep(stepTime);
  }
  await sleep(200);
}

/* Clear all overlay images */
function clearImages() {
  activeImages.forEach(img => {
    img.classList.remove('visible');
    setTimeout(() => img.remove(), 3000);
  });
  activeImages = [];
}

/* Schedule images for a year */
function scheduleImages(yearImages) {
  clearImages();
  yearImages.forEach(imgData => {
    const img = document.createElement('img');
    img.className = 'memory-img';
    img.src = imgData.file;
    img.alt = '';
    img.style.left = imgData.x;
    img.style.top  = imgData.y;

    /* small random offset for organic feel */
    const rx = (Math.random() - 0.5) * 40;
    const ry = (Math.random() - 0.5) * 30;
    img.style.transform = `translate(${rx}px, ${ry}px) rotate(${(Math.random()-0.5)*4}deg)`;

    imageOverlay.appendChild(img);
    activeImages.push(img);

    setTimeout(() => {
      img.classList.add('visible');
      /* fade out after 18s */
      setTimeout(() => {
        img.classList.remove('visible');
        setTimeout(() => img.remove(), 3000);
      }, 18000);
    }, imgData.delay);
  });
}

/* Print a filler block */
async function printFiller(index) {
  const set = FILLER_LOGS[index % FILLER_LOGS.length];
  for (const txt of set) {
    await printLine(txt, 'line-dim', CONFIG.fastTypeSpeed, 0);
    await sleep(80);
  }
}

/* ─────────────────────────────────────────────
   MAIN SEQUENCE
   ───────────────────────────────────────────── */

async function runTerminal() {
  promptSymbol.textContent = '';
  mainCursor.style.display = 'none';

  /* ── BOOT ── */
  const loadingEl = appendLine('', 'line-bright');
  loadingEl.style.opacity = 1;
  await typewrite(loadingEl, 'loading script d&d...', CONFIG.typeSpeed);
  await animateDots(loadingEl, 5, 350);

  appendLine();

  for (const log of BOOT_LOGS) {
    await sleep(log.delay);
    await printLine(log.text, log.cls, CONFIG.fastTypeSpeed);
  }

  appendLine();
  await showProgressBar('loading memories', 2000);
  appendLine();
  await printLine('[OK] system ready. starting playback...', 'line-green', CONFIG.fastTypeSpeed);
  appendLine();
  await sleep(CONFIG.sectionDelay);

  /* ── YEARS ── */
  for (let y = 0; y < YEARS.length; y++) {
    const year = YEARS[y];

    /* Year header */
    appendLine('─'.repeat(50), 'line-dim instant');
    appendLine();
    await printLine('> ' + year.label, 'line-year', CONFIG.typeSpeed);
    appendLine();
    await sleep(400);

    /* Schedule images for this year */
    scheduleImages(year.images);

    /* Print narrative lines */
    for (const ln of year.lines) {
      const spd = ln.fast ? CONFIG.fastTypeSpeed : CONFIG.typeSpeed;
      await printLine(ln.text || '', ln.cls || '', spd);
    }

    /* Filler logs */
    appendLine();
    await sleep(400);
    await printFiller(y);
    appendLine();

    if (y < YEARS.length - 1) {
      await sleep(CONFIG.yearPauseDelay);
    }
  }

  /* ── PRE-CLIMAX PAUSE ── */
  appendLine('─'.repeat(50), 'line-dim instant');
  appendLine();
  await printLine('compiling full history...', 'line-dim', CONFIG.fastTypeSpeed);
  await sleep(600);
  await printLine('rendering final output...', 'line-dim', CONFIG.fastTypeSpeed);
  await sleep(600);
  await showProgressBar('finalizing', 1500);
  appendLine();

  /* Dramatic pause */
  await sleep(2800);
  clearImages();

  /* ── ASCII ART ── */
  appendLine();
  const asciiLines = ASCII_ART.split('\n');
  for (const al of asciiLines) {
    const el = appendLine('', 'line-ascii instant');
    el.textContent = al;
    el.style.opacity = 1;
    scrollBottom();
    await sleep(30);
  }
  appendLine();

  await sleep(1200);

  /* ── FINAL MESSAGE ── */
  for (const fl of FINAL_MESSAGE) {
    await printLine(fl, 'line-final', CONFIG.typeSpeed + 8);
    await sleep(fl ? 80 : 40);
  }

  appendLine();

/* ── COMMAND SIMULATION ── */
  await sleep(800);
  const cmdEl = appendLine('', 'line-cmd');
  cmdEl.style.opacity = 1;
  await typewrite(cmdEl, '> run love.exe', CONFIG.typeSpeed);
  await sleep(500);
  await printLine('[SUCCESS] love.exe is running. no end condition found.', 'line-green', CONFIG.fastTypeSpeed);
  appendLine();
  await printLine('rendering all memories...', 'line-dim', CONFIG.fastTypeSpeed);
  await sleep(600);

  /* ── PHOTO GRID ── */
  await showPhotoGrid();

  appendLine();
  await printLine('[DONE] all memories loaded. ♥', 'line-green', CONFIG.fastTypeSpeed);
  appendLine();

  /* ── RESTORE CURSOR ── */
  promptSymbol.textContent = '> ';
  mainCursor.style.display = 'inline-block';
  scrollBottom();

  async function showPhotoGrid() {
  /* Coleta todos os arquivos de imagem de todos os anos */
  const allImages = YEARS.flatMap(y => y.images.map(i => i.file));

  const grid = document.createElement('div');
  grid.id = 'photo-grid';
  output.appendChild(grid);
  scrollBottom();

  for (const src of allImages) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    grid.appendChild(img);
    scrollBottom();
    await sleep(80);
  }

  /* Fade in do grid completo */
  await sleep(100);
  grid.classList.add('visible');
  scrollBottom();
}
}

/* Kick off */
window.addEventListener('DOMContentLoaded', runTerminal);
