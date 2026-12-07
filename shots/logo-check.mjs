import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9342;
const PROFILE = "E:/school-website/easy-school/shots/chrome-logo";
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
  const box = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return {
      w: Math.round(r.width), h: Math.round(r.height),
      border: s.borderTopWidth, bg: s.backgroundColor, radius: s.borderRadius,
      filter: s.filter === 'none' ? '-' : s.filter,
    };
  };
  const nav = (sel) => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return Math.round(r.height); };
  return {
    headerLogo: box('.site-header .logo'),
    headerImg: box('.site-header .logo img'),
    wordmark: box('.site-header .brand-wordmark'),
    brand: box('.site-header .brand'),
    navH: nav('.site-header .nav'),
    footerLogo: box('.footer-brand .logo'),
    footerImg: box('.footer-brand .logo img'),
    footerWordmark: box('.footer-brand .brand-wordmark'),
    railImg: box('.rail-logo img'),
    regLogo: box('.registration-nav .logo'),
    regImg: box('.registration-nav .logo img'),
    scrollWidth: document.documentElement.scrollWidth,
  };
})()`;

for (const [path, width, dark] of [
  ["/", 1440, false],
  ["/", 1440, true],
  ["/", 390, false],
  ["/", 390, true],
  ["/register-school", 390, false],
  ["/register-school", 390, true],
]) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
  await send("Page.navigate", { url: `http://127.0.0.1:4173${path}` });
  await sleep(1600);
  if (dark) {
    await evaluate("document.documentElement.classList.add('dark')");
    await sleep(300);
  }
  console.log(`${path} @${width}${dark ? " dark" : ""}`, JSON.stringify(await evaluate(expr)));
}
ws.close();
chrome.kill();
