import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9339;
const PROFILE = "E:/school-website/easy-school/shots/chrome-brand";
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  "--no-first-run", "--no-default-browser-check", "--disable-gpu", "--hide-scrollbars",
  "--window-size=1440,900", "about:blank",
]);

async function waitForDevtools() {
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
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
  const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  return result.result.value;
}

await send("Page.enable");
await send("Runtime.enable");

const audit = `(() => {
  const vw = innerWidth;
  const img = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), nw: el.naturalWidth, nh: el.naturalHeight, src: (el.currentSrc || el.src || '').split('/').slice(-1)[0] }; };
  const offenders = [...document.querySelectorAll('body *')]
    .filter((el) => {
      const s = getComputedStyle(el);
      if (s.position === 'fixed' || s.display === 'none') return false;
      const r = el.getBoundingClientRect();
      return r.width > 2 && (r.right > vw + 1 || r.left < -1);
    })
    .slice(0, 12)
    .map((el) => { const r = el.getBoundingClientRect(); return { tag: el.tagName, cls: String(el.className).slice(0, 60), left: Math.round(r.left), right: Math.round(r.right) }; });
  const targets = [...document.querySelectorAll('a,button,summary')]
    .filter((el) => {
      const s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden') return false;
      const r = el.getBoundingClientRect();
      return r.width && r.height && r.height < 43.5 && !(el.closest('p,li') && el.tagName === 'A');
    })
    .map((el) => ({ tag: el.tagName, label: (el.textContent || '').trim().slice(0, 32) || el.getAttribute('aria-label') || '(icon)', h: Math.round(el.getBoundingClientRect().height) }));
  return {
    url: location.pathname,
    vw,
    scrollWidth: document.documentElement.scrollWidth,
    brand: img(document.querySelector('.brand img')),
    wordmark: img(document.querySelector('.brand-wordmark')),
    rail: img(document.querySelector('.rail-logo img')),
    logoBox: (() => { const el = document.querySelector('.brand .logo'); if (!el) return null; const r = el.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), bg: getComputedStyle(el).backgroundColor }; })(),
    brandBox: (() => { const el = document.querySelector('.brand'); if (!el) return null; const r = el.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; })(),
    iconLinks: [...document.querySelectorAll('link[rel*="icon"], link[rel="apple-touch-icon"]')].map((l) => l.getAttribute('href')),
    offenders,
    targets,
  };
})()`;

for (const [path, width, height] of [
  ["/", 1440, 900],
  ["/", 390, 844],
  ["/", 320, 700],
  ["/register-school", 390, 844],
  ["/register-school", 320, 700],
  ["/login", 390, 844],
  ["/contact", 390, 844],
]) {
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  await send("Page.navigate", { url: `http://127.0.0.1:4173${path}` });
  await sleep(2600);
  console.log(`${path} @${width}`, JSON.stringify(await evaluate(audit)));
}

ws.close();
chrome.kill();
