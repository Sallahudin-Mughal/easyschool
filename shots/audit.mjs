import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = "http://127.0.0.1:4173/";
const PORT = 9334;
const PROFILE = "E:/school-website/easy-school/shots/chrome-audit2";
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-gpu",
  "--hide-scrollbars",
  "--window-size=1440,900",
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
  const result = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  return result.result.value;
}

await send("Page.enable");
await send("Runtime.enable");
await sleep(4000);

const auditExpression = `(() => {
  const vw = innerWidth;
  const sections = [...document.querySelectorAll('main > section')].map((s) => {
    const r = s.getBoundingClientRect();
    return { cls: s.className, top: Math.round(r.top + scrollY), height: Math.round(r.height), width: Math.round(r.width) };
  });
  const offenders = [...document.querySelectorAll('body *')]
    .filter((el) => {
      const s = getComputedStyle(el);
      if (s.position === 'fixed' || s.display === 'none') return false;
      const r = el.getBoundingClientRect();
      return r.width > 2 && (r.right > vw + 1 || r.left < -1);
    })
    .slice(0, 25)
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { tag: el.tagName, cls: String(el.className).slice(0, 70), left: Math.round(r.left), right: Math.round(r.right) };
    });
  const targets = [...document.querySelectorAll('a,button,summary')]
    .filter((el) => {
      const s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden') return false;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      const inText = el.closest('p,li') && el.tagName === 'A';
      return !inText && r.height < 43.5;
    })
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { tag: el.tagName, label: (el.textContent || '').trim().slice(0, 42) || el.getAttribute('aria-label') || '(icon)', h: Math.round(r.height), w: Math.round(r.width) };
    })
    .slice(0, 30);
  const heading = document.querySelector('h1');
  const headingStyle = heading ? getComputedStyle(heading) : null;
  const hero = document.querySelector('.hero-copy');
  const heroRect = hero ? hero.getBoundingClientRect() : null;
  return {
    vw,
    docHeight: document.documentElement.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth,
    sections,
    offenders,
    targets,
    headingFont: headingStyle ? headingStyle.fontFamily + ' / ' + headingStyle.fontSize : null,
    h1Count: document.querySelectorAll('main h1').length,
    h2Count: document.querySelectorAll('main h2').length,
    heroCopyHeight: heroRect ? Math.round(heroRect.height) : null,
    heroLines: heading ? Math.round(heading.getBoundingClientRect().height / parseFloat(headingStyle.lineHeight)) : null,
    cardRadii: [...new Set([...document.querySelectorAll('.module-card,.feature-card,.role-card,.plan-card')].slice(0,6).map((el) => getComputedStyle(el).borderRadius))],
  };
})()`;

const report = {};
for (const [name, width, height] of [
  ["1440", 1440, 900],
  ["1024", 1024, 768],
  ["980", 980, 900],
  ["900", 900, 900],
  ["820", 820, 1180],
  ["768", 768, 1024],
  ["390", 390, 844],
]) {
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 600 });
  await sleep(600);
  report[name] = await evaluate(auditExpression);
}

writeFileSync("E:/school-website/easy-school/shots/audit.json", JSON.stringify(report, null, 2));
const summary = Object.fromEntries(Object.entries(report).map(([k, v]) => [k, { doc: v.docHeight, scrollW: v.scrollWidth, offenders: v.offenders.length, targets: v.targets.length }]));
console.log(JSON.stringify(summary, null, 2));
ws.close();
chrome.kill();
