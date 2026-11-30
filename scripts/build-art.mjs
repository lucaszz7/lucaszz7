// Generates the hand-made terminal-style SVGs in assets/ (black + green, ASCII art, SMIL animation).
// No dependencies: `node scripts/build-art.mjs`. Generated metrics cards live in scripts/metrics.mjs.
import {writeFileSync} from 'node:fs';

const C = {
  bg: '#030703', panel: '#071009', border: '#0f3d1c', g: '#00ff66', mid: '#22c55e',
  dim: '#14532d', text: '#c8ffd4', muted: '#6fbf85', dark: '#0b1f10',
};
const MONO = "'JetBrains Mono','Cascadia Code',Consolas,'DejaVu Sans Mono','Liberation Mono',Menlo,monospace";
const CW = 0.6; // approximate monospace advance (em)

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nb = s => s.replace(/ /g, '\u00a0'); // keep spaces in ASCII art without xml:space
let uid = 0;
const id = p => `${p}${++uid}`;

const FIGLET = {
  full: [
    '██╗     ██╗   ██╗ ██████╗ █████╗ ███████╗     ██████╗  █████╗ ██████╗ ██████╗ ██╗███████╗██╗     ',
    '██║     ██║   ██║██╔════╝██╔══██╗██╔════╝    ██╔════╝ ██╔══██╗██╔══██╗██╔══██╗██║██╔════╝██║     ',
    '██║     ██║   ██║██║     ███████║███████╗    ██║  ███╗███████║██████╔╝██████╔╝██║█████╗  ██║     ',
    '██║     ██║   ██║██║     ██╔══██║╚════██║    ██║   ██║██╔══██║██╔══██╗██╔══██╗██║██╔══╝  ██║     ',
    '███████╗╚██████╔╝╚██████╗██║  ██║███████║    ╚██████╔╝██║  ██║██████╔╝██║  ██║██║███████╗███████╗',
    '╚══════╝ ╚═════╝  ╚═════╝╚═╝  ╚═╝╚══════╝     ╚═════╝ ╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝╚══════╝╚══════╝',
  ],
  lucas: [
    '██╗     ██╗   ██╗ ██████╗ █████╗ ███████╗',
    '██║     ██║   ██║██╔════╝██╔══██╗██╔════╝',
    '██║     ██║   ██║██║     ███████║███████╗',
    '██║     ██║   ██║██║     ██╔══██║╚════██║',
    '███████╗╚██████╔╝╚██████╗██║  ██║███████║',
    '╚══════╝ ╚═════╝  ╚═════╝╚═╝  ╚═╝╚══════╝',
  ],
  gabriel: [
    ' ██████╗  █████╗ ██████╗ ██████╗ ██╗███████╗██╗     ',
    '██╔════╝ ██╔══██╗██╔══██╗██╔══██╗██║██╔════╝██║     ',
    '██║  ███╗███████║██████╔╝██████╔╝██║█████╗  ██║     ',
    '██║   ██║██╔══██║██╔══██╗██╔══██╗██║██╔══╝  ██║     ',
    '╚██████╔╝██║  ██║██████╔╝██║  ██║██║███████╗███████╗',
    ' ╚═════╝ ╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝╚═╝╚══════╝╚══════╝',
  ],
};

// ---------- building blocks ----------
const defs = () => `<defs>
<filter id="glow" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<linearGradient id="scan" x2="0" y2="1"><stop stop-color="${C.g}" stop-opacity="0"/><stop offset=".5" stop-color="${C.g}" stop-opacity=".07"/><stop offset="1" stop-color="${C.g}" stop-opacity="0"/></linearGradient>
<pattern id="crt" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="${C.g}" opacity=".035"/></pattern>
</defs>`;

const fadeIn = (begin, dur = 0.35) =>
  `<animate attributeName="opacity" from="0" to="1" begin="${begin.toFixed(2)}s" dur="${dur}s" fill="freeze"/>`;

const blink = begin =>
  `<animate attributeName="opacity" values="1;0" calcMode="discrete" dur="1.1s" begin="${begin.toFixed(2)}s" repeatCount="indefinite"/>`;

/** Text revealed one character at a time (typewriter). Returns {svg, end}. */
function typed(x, y, str, {size = 14, fill = C.text, begin = 0, cps = 30, weight = 400, ls = 0, cursor = false} = {}) {
  const cw = size * CW + ls;
  const cid = id('t');
  const n = [...str].length;
  const dur = Math.max(n / cps, 0.1);
  const values = Array.from({length: n + 1}, (_, i) => (i * cw + (i ? 2 : 0)).toFixed(1)).join(';');
  const end = begin + dur;
  let svg = `<clipPath id="${cid}"><rect x="${x - 1}" y="${y - size * 1.1}" width="0" height="${size * 1.5}">`
    + `<animate attributeName="width" values="${values}" calcMode="discrete" begin="${begin.toFixed(2)}s" dur="${dur.toFixed(2)}s" fill="freeze"/></rect></clipPath>`
    + `<text x="${x}" y="${y}" clip-path="url(#${cid})" font-size="${size}" fill="${fill}" font-weight="${weight}"${ls ? ` letter-spacing="${ls}"` : ''}>${esc(str)}</text>`;
  if (cursor) {
    svg += `<rect x="${x + n * cw + 3}" y="${y - size * 0.85}" width="${size * 0.55}" height="${size}" fill="${C.g}" opacity="0">${blink(end)}</rect>`;
  }
  return {svg, end};
}

function rain(w, h, cols, seed) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const glyphs = '01{}<>/=;#$*+';
  let out = `<g font-size="12" opacity=".10" fill="${C.g}">`;
  for (let i = 0; i < cols; i++) {
    const x = Math.round((i + rnd() * 0.6) * (w / cols));
    const len = 6 + Math.floor(rnd() * 10);
    const colH = len * 14;
    const dur = (7 + rnd() * 9).toFixed(1);
    const delay = (-rnd() * 14).toFixed(1);
    let col = '';
    for (let j = 0; j < len; j++) {
      const ch = glyphs[Math.floor(rnd() * glyphs.length)];
      col += `<text x="${x}" y="${j * 14}"${j === len - 1 ? ' opacity="1" fill="#b6ffcc"' : ` opacity="${(0.25 + (j / len) * 0.6).toFixed(2)}"`}>${esc(ch)}</text>`;
    }
    out += `<g>${col}<animateTransform attributeName="transform" type="translate" from="0 ${-colH}" to="0 ${h + colH}" dur="${dur}s" begin="${delay}s" repeatCount="indefinite"/></g>`;
  }
  return out + '</g>';
}

const scanline = (w, h) =>
  `<rect width="${w}" height="60" fill="url(#scan)"><animateTransform attributeName="transform" type="translate" from="0 -60" to="0 ${h}" dur="7s" repeatCount="indefinite"/></rect>`
  + `<rect width="${w}" height="${h}" fill="url(#crt)"/>`;

function windowFrame(w, h, left, right = '') {
  return `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="12" fill="${C.bg}" stroke="${C.border}"/>`
    + `<path d="M1 34H${w - 1}" stroke="${C.border}"/>`
    + `<rect x="1" y="1" width="${w - 2}" height="33" rx="11" fill="${C.panel}"/><rect x="1" y="22" width="${w - 2}" height="12" fill="${C.panel}"/>`
    + `<circle cx="20" cy="17.5" r="5" fill="${C.dim}"/><circle cx="37" cy="17.5" r="5" fill="${C.mid}" opacity=".7"/><circle cx="54" cy="17.5" r="5" fill="${C.g}"/>`
    + `<text x="74" y="21.5" font-size="11" letter-spacing="1.4" fill="${C.muted}">${esc(left)}</text>`
    + (right ? `<text x="${w - 18}" y="21.5" font-size="11" letter-spacing="1" fill="${C.muted}" text-anchor="end">${esc(right)}</text>` : '');
}

function ascii(rows, x, y0, {step, size, charW, cols, begin = 0, fill = C.g, gap = 0.09}) {
  return `<g filter="url(#glow)" fill="${fill}" font-size="${size}">` + rows.map((r, i) =>
    `<text x="${x}" y="${(y0 + i * step).toFixed(1)}" textLength="${(cols ?? [...r].length) * charW}" lengthAdjust="spacingAndGlyphs" opacity="0">${esc(nb(r))}${fadeIn(begin + i * gap, 0.3)}</text>`).join('') + '</g>';
}

const svgDoc = (w, h, title, desc, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc">
<title id="title">${esc(title)}</title>
<desc id="desc">${esc(desc)}</desc>
${defs()}
<g font-family="${MONO}">
${body}
</g>
</svg>
`;

const statusDot = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="4" fill="${C.g}"><animate attributeName="opacity" values="1;.25;1" dur="2.4s" repeatCount="indefinite"/></circle>`;

const prompt = (x, y, cmd, begin, size = 14) => {
  const p = 'lucas@github:~$ ';
  const t = typed(x + p.length * size * CW, y, cmd, {size, begin, fill: C.text, cps: 14});
  return {svg: `<text x="${x}" y="${y}" font-size="${size}" fill="${C.g}">${esc(p)}</text>` + t.svg, end: t.end};
};

// ---------- hero (desktop) ----------
function hero() {
  const W = 960, H = 330;
  let b = rain(W, H, 34, 7) + windowFrame(W, H, 'LUCAS GABRIEL / SOFTWARE DEVELOPMENT', '@lucaszz7');
  const p = prompt(40, 68, 'whoami', 0.3);
  b += p.svg;
  b += ascii(FIGLET.full, 40, 98, {step: 15, size: 14.5, charW: 880 / 97, begin: p.end + 0.15});
  let t = p.end + 0.15 + 6 * 0.09 + 0.4;
  const l1 = typed(40, 210, '> SOFTWARE DEVELOPMENT', {size: 17, fill: C.g, weight: 700, ls: 3, begin: t, cps: 34});
  const l2 = typed(40, 238, '> Computer Programming Student · 12th year', {size: 15, begin: l1.end + 0.15, cps: 40});
  const l3 = typed(40, 266, '> Welcome to my GitHub!', {size: 15, fill: C.g, begin: l2.end + 0.15, cps: 26, cursor: true});
  b += l1.svg + l2.svg + l3.svg;
  b += `<path d="M24 290H936" stroke="${C.border}"/>`;
  b += statusDot(44, 309) + `<text x="56" y="313" font-size="11.5" letter-spacing="1.4" fill="${C.g}">OPEN TO INTERNSHIPS &amp; JUNIOR ROLES</text>`;
  b += `<text x="936" y="313" font-size="11.5" letter-spacing="1.4" fill="${C.muted}" text-anchor="end">AVEIRO, PORTUGAL · PT / EN / ES</text>`;
  b += scanline(W, H);
  return svgDoc(W, H, 'Lucas Gabriel, Software Development',
    'Terminal-style banner with Lucas Gabriel in ASCII art. Software Development. Computer Programming Student, 12th year. Welcome to my GitHub! Open to internships and junior roles. Aveiro, Portugal.', b);
}

// ---------- hero (mobile) ----------
function heroMobile() {
  const W = 480, H = 420;
  const cw = 432 / 52;
  let b = rain(W, H, 18, 11) + windowFrame(W, H, 'LUCAS GABRIEL / SOFTWARE DEVELOPMENT');
  const p = prompt(24, 62, 'whoami', 0.3, 13);
  b += p.svg;
  b += ascii(FIGLET.lucas, 24, 90, {step: 14, size: cw / CW, charW: cw, begin: p.end + 0.15});
  b += ascii(FIGLET.gabriel, 24, 182, {step: 14, size: cw / CW, charW: cw, begin: p.end + 0.7});
  const t = p.end + 0.7 + 0.9;
  const l1 = typed(24, 286, '> SOFTWARE DEVELOPMENT', {size: 15, fill: C.g, weight: 700, ls: 2, begin: t, cps: 34});
  const l2 = typed(24, 312, '> Computer Programming Student · 12th year', {size: 13, begin: l1.end + 0.15, cps: 40});
  const l3 = typed(24, 338, '> Welcome to my GitHub!', {size: 13, fill: C.g, begin: l2.end + 0.15, cps: 26, cursor: true});
  b += l1.svg + l2.svg + l3.svg;
  b += `<path d="M16 358H464" stroke="${C.border}"/>`;
  b += statusDot(28, 378) + `<text x="40" y="382" font-size="10.5" letter-spacing="1.2" fill="${C.g}">OPEN TO INTERNSHIPS &amp; JUNIOR ROLES</text>`;
  b += `<text x="24" y="404" font-size="10.5" letter-spacing="1.2" fill="${C.muted}">AVEIRO, PORTUGAL · @lucaszz7</text>`;
  b += scanline(W, H);
  return svgDoc(W, H, 'Lucas Gabriel, Software Development',
    'Terminal-style banner with Lucas Gabriel in ASCII art. Software Development. Computer Programming Student, 12th year. Welcome to my GitHub! Open to internships and junior roles.', b);
}

// ---------- at a glance (neofetch) ----------
function glance() {
  const W = 960, H = 394;
  let b = windowFrame(W, H, 'AT A GLANCE', 'neofetch');
  const p = prompt(40, 68, 'neofetch', 0.2);
  b += p.svg;
  const art = [
    '.--------------------------.',
    '|  .--------------------.  |',
    '|  |  $ ./lucas.py      |  |',
    '|  |  > loading skills  |  |',
    '|  |  > tests: passed   |  |',
    '|  |  > ready to work_  |  |',
    '|  |                    |  |',
    "|  '--------------------'  |",
    "'-------------.  .---------'",
    '        ______|__|______',
    '       /  ::::::::::::  \\',
    '      /__________________\\',
  ];
  b += ascii(art, 40, 108, {step: 18, size: 13.5, charW: 13.5 * CW, begin: p.end + 0.1, gap: 0.05});
  const info = [
    ['Name', 'Lucas Gabriel Ferreira da Silva'],
    ['Role', 'Software Development (student)'],
    ['Course', 'Computer Programming, Level 4 · 12th year'],
    ['Experience', 'Software Dev Intern @ Sysdev (Jun to Jul 2026)'],
    ['Project', 'SkillPath, my Apps for Good project'],
    ['Stack', 'Python · SQL · TypeScript · Next.js · React'],
    ['Databases', 'SQL Server · PostgreSQL (Supabase) · SQLite'],
    ['Languages', 'Portuguese (native) · English B1 · Spanish B1'],
    ['Honors', 'Excellence Board · 10th & 11th year'],
    ['Status', 'Open to internships & junior roles'],
  ];
  const x = 420, size = 13.5, keyW = 12 * size * CW;
  const start = p.end + 0.3;
  b += `<g opacity="0">${fadeIn(start)}<text x="${x}" y="104" font-size="16" font-weight="700" fill="${C.g}" filter="url(#glow)">lucas<tspan fill="${C.text}">@</tspan>lucaszz7</text>`
    + `<text x="${x}" y="124" font-size="${size}" fill="${C.dim}">${'-'.repeat(14)}</text></g>`;
  info.forEach(([k, v], i) => {
    const y = 150 + i * 22;
    b += `<g opacity="0">${fadeIn(start + 0.15 + i * 0.12, 0.25)}<text x="${x}" y="${y}" font-size="${size}" font-weight="700" fill="${C.g}">${esc(k)}</text>`
      + `<text x="${x + keyW}" y="${y}" font-size="${size}" fill="${C.text}">${esc(v)}</text></g>`;
  });
  const sw = ['#030703', '#0b1f10', '#14532d', '#166534', '#16a34a', '#22c55e', '#00ff66', '#b6ffcc'];
  b += `<g opacity="0">${fadeIn(start + 0.3 + info.length * 0.12)}` + sw.map((c, i) =>
    `<rect x="${x + i * 30}" y="${150 + info.length * 22 - 6}" width="26" height="14" fill="${c}" stroke="${C.border}"/>`).join('') + '</g>';
  b += scanline(W, H);
  return svgDoc(W, H, 'Lucas Gabriel at a glance',
    'Neofetch-style summary. ' + info.map(([k, v]) => `${k}: ${v}.`).join(' '), b);
}

// ---------- project cards ----------
function project({path, title, subtitle, bullets, tags, status, icon, desc}) {
  const W = 480, H = 300;
  let b = windowFrame(W, H, path);
  b += `<rect x="${W - 96}" y="9" width="80" height="18" rx="4" fill="none" stroke="${C.g}" opacity=".8"/>`
    + `<text x="${W - 56}" y="21.5" font-size="10" letter-spacing="1.6" fill="${C.g}" text-anchor="middle">PRIVATE</text>`;
  b += ascii(icon, W - 24 - 11 * 11 * CW, 62, {step: 13, size: 11, charW: 11 * CW, cols: 11, begin: 0.2, fill: C.mid, gap: 0.08});
  b += `<text x="24" y="72" font-size="17" font-weight="700" fill="${C.text}">${esc(title[0])}</text>`;
  if (title[1]) b += `<text x="24" y="94" font-size="17" font-weight="700" fill="${C.g}" filter="url(#glow)">${esc(title[1])}</text>`;
  b += `<text x="24" y="118" font-size="11.5" fill="${C.muted}">${esc(subtitle)}</text>`;
  bullets.forEach((t, i) => {
    b += `<g opacity="0">${fadeIn(0.5 + i * 0.18, 0.3)}<text x="24" y="${148 + i * 21}" font-size="12"><tspan fill="${C.g}">› </tspan><tspan fill="${C.text}">${esc(t)}</tspan></text></g>`;
  });
  let x = 24, y = 236;
  for (const tag of tags) {
    const w = [...tag].length * 10.5 * CW + 16;
    if (x + w > W - 24) { x = 24; y += 24; }
    b += `<rect x="${x}" y="${y - 13}" width="${w}" height="19" rx="9.5" fill="${C.dark}" stroke="${C.dim}"/><text x="${x + 8}" y="${y}" font-size="10.5" fill="${C.g}">${esc(tag)}</text>`;
    x += w + 6;
  }
  b += `<path d="M16 ${H - 30}H${W - 16}" stroke="${C.border}"/>`;
  b += statusDot(28, H - 14) + `<text x="40" y="${H - 10}" font-size="10.5" letter-spacing="1.2" fill="${C.g}">${esc(status)}</text>`;
  b += `<text x="${W - 24}" y="${H - 10}" font-size="10.5" fill="${C.muted}" text-anchor="end">details on request</text>`;
  b += scanline(W, H);
  return svgDoc(W, H, title.join(' '), desc, b);
}

// ---------- skills tree ----------
function skills() {
  const W = 960;
  const tree = [
    ['languages', ['Python', 'SQL', 'TypeScript', 'JavaScript', 'C', 'C++', 'C#', 'HTML', 'CSS']],
    ['frameworks', ['PySide6 (Qt)', 'Tkinter', 'Next.js', 'React', 'Tailwind CSS']],
    ['databases', ['SQL Server', 'PostgreSQL (Supabase)', 'SQLite']],
    ['tools', ['Git', 'GitHub', 'Docker', 'VS Code', 'PyInstaller', 'Playwright', 'Vitest', 'Vercel', 'Netlify']],
    ['systems', ['Windows services', 'ODBC', 'Sage 50', 'MyTeam', 'BackOffice MSS']],
    ['ai', ['Claude Code', 'AI-assisted dev', 'Prompt engineering', 'LLM APIs', 'JSON Schema', 'MCP']],
  ];
  const H = 110 + tree.length * 24 + 40;
  let b = windowFrame(W, H, '~/skills', 'tree');
  const p = prompt(40, 68, 'tree ~/skills', 0.2);
  b += p.svg;
  const size = 13.5, cw = size * CW, start = p.end + 0.2;
  b += `<g opacity="0">${fadeIn(start, 0.2)}<text x="40" y="98" font-size="${size}" font-weight="700" fill="${C.g}">skills/</text></g>`;
  tree.forEach(([dir, items], i) => {
    const y = 122 + i * 24;
    const branch = i === tree.length - 1 ? '└── ' : '├── ';
    b += `<g opacity="0">${fadeIn(start + 0.12 + i * 0.12, 0.25)}<text x="40" y="${y}" font-size="${size}"><tspan fill="${C.dim}">${branch}</tspan><tspan fill="${C.g}" font-weight="700">${dir}/</tspan></text>`
      + `<text x="${40 + 20 * cw}" y="${y}" font-size="${size}" fill="${C.text}">${esc(items.join(' · '))}</text></g>`;
  });
  const total = tree.reduce((n, [, items]) => n + items.length, 0);
  b += `<g opacity="0">${fadeIn(start + 0.3 + tree.length * 0.12)}<text x="40" y="${122 + tree.length * 24 + 14}" font-size="12" fill="${C.muted}">${tree.length} directories, ${total} skills</text></g>`;
  b += scanline(W, H);
  return svgDoc(W, H, 'Technical skills',
    tree.map(([d, items]) => `${d}: ${items.join(', ')}.`).join(' '), b);
}

// ---------- footer ----------
function footer() {
  const W = 960, H = 64;
  let b = `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10" fill="${C.bg}" stroke="${C.border}"/>`;
  const cmd = `echo "Thanks for stopping by. Reach me at lucas.gb318@gmail.com"`;
  b += `<text x="24" y="38" font-size="14" fill="${C.g}">lucas@github:~$ <tspan fill="${C.text}">${esc(cmd)}</tspan></text>`;
  b += `<rect x="${24 + (16 + [...cmd].length) * 14 * CW + 6}" y="26" width="8" height="15" fill="${C.g}">${blink(0)}</rect>`;
  return svgDoc(W, H, 'Lucas Gabriel, Software Development, @lucaszz7', 'Thanks for stopping by. Reach me at lucas.gb318@gmail.com.', b);
}

const out = (f, s) => writeFileSync(new URL(`../assets/${f}`, import.meta.url), s);
out('hero.svg', hero());
out('hero-mobile.svg', heroMobile());
out('glance.svg', glance());
out('skills.svg', skills());
out('footer.svg', footer());
out('project-kit.svg', project({
  path: '~/projects/kit-validacao',
  title: ['MyTeam × ERP', 'Validation Kit'],
  subtitle: 'Sysdev work placement · final-year project (PAP)',
  bullets: [
    'compares orders & sales across 4 data sources',
    'validates seller mapping: MSS ↔ Sage 50',
    'env checks: Windows services · WebAPI · SQL',
    'Excel export · Credential Manager · .exe build',
  ],
  tags: ['Python', 'PySide6', 'SQL Server', 'pyodbc', 'PyInstaller'],
  status: 'DESKTOP APP · 2026',
  icon: ['  _______  ', ' /       \\ ', '|\\_______/|', '|   SQL   |', '|\\_______/|', ' \\_______/ '],
  desc: 'MyTeam × ERP Validation Kit. Python and PySide6 desktop app built during the Sysdev internship: compares orders and sales across four data sources in SQL Server, validates seller mapping between BackOffice MSS and Sage 50, checks the environment and exports to Excel. Private repository.',
}));
out('project-skillpath.svg', project({
  path: '~/projects/skillpath',
  title: ['SkillPath', 'Career Guidance Platform'],
  subtitle: 'Apps for Good project · built with Claude Code',
  bullets: [
    'vocational test · career challenges · portfolio · XP',
    'Next.js App Router · React · TypeScript',
    'Supabase Postgres: auth · RLS · SQL functions',
    'Playwright E2E · Vitest · demo on Vercel',
  ],
  tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Playwright', 'Vitest', 'Claude Code'],
  status: 'IN DEVELOPMENT · APPS FOR GOOD',
  icon: ['     |>    ', '    /\\     ', '   /  \\/\\  ', '  /   /  \\ ', ' /___/____\\', '   XP ++   '],
  desc: 'SkillPath, a career guidance web platform and my Apps for Good project, in development with Claude Code as an AI pair programmer. Vocational test, career challenges, portfolio and XP progression. Next.js App Router, React and TypeScript on Supabase PostgreSQL with Row Level Security and SQL functions. Playwright end-to-end tests, Vitest, demo on Vercel. Private repository.',
}));
console.log('SVGs written');
