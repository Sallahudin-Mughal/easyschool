import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = "http://127.0.0.1:4173/";
const PORT = 9346;
const PROFILE = "E:/school-website/easy-school/shots/chrome-icons";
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
await sleep(5000);

const measure = `(() => {
  const boxes = [...document.querySelectorAll('.module-card .icon-tile, .role-card .icon-tile, .feature-card .icon-tile, .step-icon')];
  const report = boxes.slice(0, 40).map((tile) => {
    const svg = tile.querySelector('svg');
    const cs = svg ? getComputedStyle(svg) : null;
    const r = svg ? svg.getBoundingClientRect() : null;
    return {
      icon: svg ? svg.getAttribute('class') : 'none',
      w: r ? Math.round(r.width) : 0,
      h: r ? Math.round(r.height) : 0,
      color: cs ? cs.color : null,
      tint: getComputedStyle(tile).backgroundColor,
    };
  });
  return {
    tiles: report.length,
    sample: report.slice(0, 8),
    emptyTiles: boxes.filter((t) => !t.querySelector('svg')).length,
  };
})()`;

const results = {};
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
  await sleep(900);
  results[name] = await evaluate(measure);
  const shot = await send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
  });
  writeFileSync(
    `E:/school-website/easy-school/shots/icons-${name}.png`,
    Buffer.from(shot.data, "base64"),
  );
}

writeFileSync(
  "E:/school-website/easy-school/shots/icons.json",
  JSON.stringify(results, null, 2),
);
console.log(JSON.stringify(results, null, 2));
ws.close();
chrome.kill();
