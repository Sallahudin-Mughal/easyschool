import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = "http://127.0.0.1:4173/";
const PORT = 9352;
const PROFILE = "E:/school-website/easy-school/shots/chrome-hero-color";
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
  const h1 = document.querySelector('#hero-title');
  const accent = h1?.querySelector('.hero-title-accent');
  const em = h1?.querySelector('em');
  const home = document.querySelector('.home');
  const style = h1 ? getComputedStyle(h1) : null;
  return {
    dark: document.documentElement.classList.contains('dark'),
    accentColor: accent ? getComputedStyle(accent).color : null,
    accentText: accent ? accent.innerText.replace(/\\n/g, ' / ') : null,
    emColor: em ? getComputedStyle(em).color : null,
    emText: em ? em.innerText : null,
    h1Color: style ? style.color : null,
    h1FontSize: style ? style.fontSize : null,
    h1Lines: style
      ? Math.round(h1.getBoundingClientRect().height / parseFloat(style.lineHeight))
      : null,
    amberVar: home ? getComputedStyle(home).getPropertyValue('--home-amber').trim() : null,
    scrollWidth: document.documentElement.scrollWidth,
    vw: innerWidth,
  };
})()`;

const report = {};
for (const [name, width] of [
  ["1440", 1440],
  ["390", 390],
]) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height: width === 390 ? 844 : 1000,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  await sleep(700);
  for (const theme of ["light", "dark"]) {
    await evaluate(
      theme === "dark"
        ? "document.documentElement.classList.add('dark')"
        : "document.documentElement.classList.remove('dark')",
    );
    await sleep(350);
    report[`${name}-${theme}`] = await evaluate(expression);
  }
}

console.log(JSON.stringify(report, null, 2));
ws.close();
chrome.kill();
