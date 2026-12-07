import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
const CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe";const URL="http://127.0.0.1:4173/";const PORT=9338;const PROFILE="E:/school-website/easy-school/shots/chrome-final";mkdirSync(PROFILE,{recursive:true});
const chrome=spawn(CHROME,["--headless=new",`--remote-debugging-port=${PORT}`,`--user-data-dir=${PROFILE}`,"--no-first-run","--no-default-browser-check","--disable-gpu","--hide-scrollbars","--window-size=1440,900",URL]);
async function wait(){for(let i=0;i<80;i++){try{const l=await(await fetch(`http://127.0.0.1:${PORT}/json`)).json();const p=l.find(t=>t.type==="page");if(p)return p;}catch{}await sleep(250);}throw new Error("no devtools");}
const page=await wait();const ws=new WebSocket(page.webSocketDebuggerUrl);let id=0;const pending=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const{resolve,reject}=pending.get(m.id);pending.delete(m.id);m.error?reject(new Error(JSON.stringify(m.error))):resolve(m.result);}};
await new Promise(r=>ws.onopen=r);
const send=(method,params={})=>{const i=++id;ws.send(JSON.stringify({id:i,method,params}));return new Promise((res,rej)=>pending.set(i,{resolve:res,reject:rej}));};
const evalx=async expression=>(await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true})).result.value;
await send("Page.enable");await send("Runtime.enable");await sleep(3500);
const geom=`(() => {
  const rect = (el) => { const r = el.getBoundingClientRect(); return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}; };
  const cards = [...document.querySelectorAll('.plan-card')].map(c => ({
    cls: c.className,
    rect: rect(c),
    head: rect(c.querySelector('.plan-head')),
    body: rect(c.querySelector('.plan-body')),
    cta: rect(c.querySelector('.plan-cta')),
    price: c.querySelector('.plan-price strong').textContent,
  }));
  const modules = [...document.querySelectorAll('.module-card')].slice(0,3).map(c => ({rect:rect(c), icon:rect(c.querySelector('.icon-tile')), h3:rect(c.querySelector('h3'))}));
  const features = [...document.querySelectorAll('.feature-card')].map(c => ({card:rect(c), mini:rect(c.querySelector('.mini-panel')), miniW:Math.round(c.querySelector('.mini-panel').scrollWidth)}));
  const headings = [...document.querySelectorAll('main h2')].map(h => ({text:h.textContent.trim().slice(0,44), w:rect(h).w, h:rect(h).h, fs:getComputedStyle(h).fontSize}));
  return {cards, modules, features, headings, planGrid: rect(document.querySelector('.pricing-grid')), planIncludes: rect(document.querySelector('.plan-includes'))};
})()`;
const report = {};
for (const [name,w,h] of [["1440",1440,900],["1024",1024,768],["390",390,844]]) {
  await send("Emulation.setDeviceMetricsOverride",{width:w,height:h,deviceScaleFactor:1,mobile:w<600});
  await sleep(600);
  report[name] = await evalx(geom);
  const shot = await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:true,fromSurface:true});
  writeFileSync(`E:/school-website/easy-school/shots/after-${name}.png`, Buffer.from(shot.data,"base64"));
}
console.log(JSON.stringify(report,null,1));
ws.close();chrome.kill();
