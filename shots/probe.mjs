import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = "http://127.0.0.1:4173/";
const PORT = 9335;
const PROFILE = "E:/school-website/easy-school/shots/chrome-probe";
mkdirSync(PROFILE, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  "--no-first-run", "--no-default-browser-check", "--disable-gpu", "--hide-scrollbars",
  "--window-size=1440,900", URL,
]);
async function wait() {
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const p = list.find((t) => t.type === "page");
      if (p) return p;
    } catch {}
    await sleep(250);
  }
  throw new Error("no devtools");
}
const page = await wait();
const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0; const pending = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const {resolve,reject}=pending.get(m.id); pending.delete(m.id); m.error?reject(new Error(JSON.stringify(m.error))):resolve(m.result); } };
await new Promise((r) => (ws.onopen = r));
const send = (method, params={}) => { const i=++id; ws.send(JSON.stringify({id:i,method,params})); return new Promise((res,rej)=>pending.set(i,{resolve:res,reject:rej})); };
const evalx = async (expression) => (await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true})).result.value;
await send("Page.enable"); await send("Runtime.enable"); await sleep(4000);
const expr = `(() => {
  const h1 = document.querySelector('.hero-copy h1');
  const lines = [];
  const walk = (node) => {
    if (node.nodeType === 3) {
      const range = document.createRange();
      for (let i = 0; i < node.length; i++) {
        range.setStart(node, i); range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        const text = node.textContent[i];
        const last = lines[lines.length - 1];
        if (!last || Math.abs(last.top - Math.round(rect.top)) > 2) lines.push({ top: Math.round(rect.top), text });
        else last.text += text;
      }
    } else if (node.nodeName !== 'BR') {
      node.childNodes.forEach(walk);
    } else {
      lines.push({ top: -1, text: '/' });
    }
  };
  h1.childNodes.forEach(walk);
  const copy = document.querySelector('.hero-copy').getBoundingClientRect();
  const frame = document.querySelector('.app-frame').getBoundingClientRect();
  return { lines: lines.map(l => l.text), copyWidth: Math.round(copy.width), frame: { w: Math.round(frame.width), h: Math.round(frame.height) }, h1Height: Math.round(h1.getBoundingClientRect().height) };
})()`;
for (const [w, h] of [[1440,900],[1280,800],[1180,800],[1024,768],[900,900],[390,844]]) {
  await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:w<600});
  await sleep(500);
  console.log(w, JSON.stringify(await evalx(expr)));
}
ws.close(); chrome.kill();
