import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = "http://127.0.0.1:4173/";
const PORT = 9348;
const PROFILE = "E:/school-website/easy-school/shots/chrome-icon-audit";
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-gpu",
  "--hide-scrollbars",
  "--window-size=1440,1000",
  URL,
]);

async function waitForDevtools() {
  for (let i = 0; i < 80; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page) return page;
    } catch {}
    await sleep(250);
  }
  throw new Error("DevTools did not start");
}

const page = await waitForDevtools();
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
ws.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
  }
};
await new Promise((resolve) => (ws.onopen = resolve));
function send(method, params = {}) {
  const callId = ++id;
  ws.send(JSON.stringify({ id: callId, method, params }));
  return new Promise((resolve, reject) => pending.set(callId, { resolve, reject }));
}
async function evaluate(expression) {
  const result = await send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  return result.result.value;
}

await send("Page.enable");
await send("Runtime.enable");
await sleep(4000);

const expression = `(() => {
  function parse(rgb) {
    const m = rgb.match(/rgba?\\(([^)]+)\\)/);
    if (!m) return null;
    const p = m[1].split(',').map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function lum({ r, g, b }) {
    const map = (v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * map(r) + 0.7152 * map(g) + 0.0722 * map(b);
  }
  function contrast(fg, bg) {
    const L1 = lum(fg), L2 = lum(bg);
    return +(((Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05)).toFixed(2));
  }
  const tiles = [...document.querySelectorAll('.module-card, .role-card, .feature-card')]
    .map((card) => {
      const tile = card.querySelector('.icon-tile');
      const svg = tile?.querySelector('svg');
      if (!tile || !svg) return null;
      const bodyBg = parse(getComputedStyle(document.body).backgroundColor);
      let bg = parse(getComputedStyle(tile).backgroundColor);
      if (bg && bg.a < 1 && bodyBg) {
        bg = { r: bg.r, g: bg.g, b: bg.b, a: 1 };
      }
      const fg = parse(getComputedStyle(svg).color);
      return {
        tone: [...card.classList].find((c) => c.startsWith('tone-')),
        icon: svg.getAttribute('class').includes('bold-duotone') ? 'bold-duotone' : 'other',
        color: getComputedStyle(svg).color,
        bg: getComputedStyle(tile).backgroundColor,
        contrast: fg && bg ? contrast(fg, bg) : null,
      };
    })
    .filter(Boolean);
  const unique = [];
  const seen = new Set();
  for (const t of tiles) {
    const key = t.tone + t.bg;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(t);
    }
  }
  const small = [...document.querySelectorAll('.hero-points svg, .plan-list svg, .rail-item svg')]
    .slice(0, 6)
    .map((svg) => ({
      icon: svg.getAttribute('class'),
      w: Math.round(svg.getBoundingClientRect().width),
      color: getComputedStyle(svg).color,
    }));
  return {
    dark: document.documentElement.classList.contains('dark'),
    tiles: tiles.length,
    nonDuotone: tiles.filter((t) => t.icon !== 'bold-duotone').length,
    minContrast: Math.min(...unique.map((t) => t.contrast ?? 0)),
    unique,
    small,
  };
})()`;

const report = {};
for (const theme of ["light", "dark"]) {
  await evaluate(
    theme === "dark"
      ? "document.documentElement.classList.add('dark')"
      : "document.documentElement.classList.remove('dark')",
  );
  await sleep(500);
  report[theme] = await evaluate(expression);
}

console.log(JSON.stringify(report, null, 2));
ws.close();
chrome.kill();
