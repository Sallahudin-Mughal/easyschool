import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9341;
const PROFILE = "E:/school-website/easy-school/shots/chrome-pricing";
mkdirSync(PROFILE, { recursive: true });
const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  "--no-first-run", "--no-default-browser-check", "--disable-gpu", "--hide-scrollbars",
  "--window-size=1440,900", "about:blank",
]);
async function wait() {
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) return page;
    } catch {}
    await sleep(250);
  }
  throw new Error("no devtools");
}
const page = await wait();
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
  const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  return result.result.value;
}
await send("Page.enable");
await send("Runtime.enable");

const expr = `(() => {
  const cards = [...document.querySelectorAll('.plan-card')].map((el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return {
      name: el.querySelector('.plan-name')?.textContent.trim(),
      x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height),
      display: s.display, cols: s.gridTemplateColumns,
    };
  });
  const rows = [...new Set(cards.map((c) => c.y))].length;
  return { rows, cards };
})()`;

for (const width of [1440, 1280, 1180, 1179, 1000, 820, 768, 760, 700, 560, 390, 320]) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
  await send("Page.navigate", { url: `http://127.0.0.1:4173/` });
  await sleep(1800);
  const result = await evaluate(expr);
  const perRow = result.cards.reduce((acc, card) => {
    const key = result.cards.find((c) => c.y === card.y)?.y ?? card.y;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  console.log(width, JSON.stringify({
    rows: result.rows,
    perRow: Object.values(perRow),
    cards: result.cards.map((c) => `${c.name}:${c.w}x${c.h}@${c.x},${c.y}${c.display === 'grid' ? '(h)' : ''}`),
  }));
}
ws.close();
chrome.kill();
