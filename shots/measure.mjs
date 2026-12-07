import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = "http://127.0.0.1:4173/";
const PORT = 9336;
const PROFILE = "E:/school-website/easy-school/shots/chrome-measure";
mkdirSync(PROFILE, { recursive: true });
const chrome = spawn(CHROME, ["--headless=new",`--remote-debugging-port=${PORT}`,`--user-data-dir=${PROFILE}`,"--no-first-run","--no-default-browser-check","--disable-gpu","--hide-scrollbars","--window-size=1440,900",URL]);
async function wait(){for(let i=0;i<80;i++){try{const l=await(await fetch(`http://127.0.0.1:${PORT}/json`)).json();const p=l.find(t=>t.type==="page");if(p)return p;}catch{}await sleep(250);}throw new Error("no devtools");}
const page=await wait();const ws=new WebSocket(page.webSocketDebuggerUrl);let id=0;const pending=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const{resolve,reject}=pending.get(m.id);pending.delete(m.id);m.error?reject(new Error(JSON.stringify(m.error))):resolve(m.result);}};
await new Promise(r=>ws.onopen=r);
const send=(method,params={})=>{const i=++id;ws.send(JSON.stringify({id:i,method,params}));return new Promise((res,rej)=>pending.set(i,{resolve:res,reject:rej}));};
const evalx=async expression=>(await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true})).result.value;
await send("Page.enable");await send("Runtime.enable");await sleep(3500);
const expr=`(async () => {
  await document.fonts.ready;
  const h1 = document.querySelector('.hero-copy h1');
  const cs = getComputedStyle(h1);
  const probe = document.createElement('span');
  probe.style.position='absolute';probe.style.visibility='hidden';probe.style.whiteSpace='nowrap';
  probe.style.fontFamily=cs.fontFamily;probe.style.fontWeight=cs.fontWeight;probe.style.letterSpacing=cs.letterSpacing;
  document.body.appendChild(probe);
  const texts=['Run your whole school','Run your school','from one calm place.','School, in one calm place.','The school day, in one place.','Your whole school, in one place.'];
  const out={};
  for(const size of [76,72,68,64,60,56,52]){
    probe.style.fontSize=size+'px';
    out[size]=Object.fromEntries(texts.map(t=>{probe.textContent=t;return [t,Math.round(probe.getBoundingClientRect().width)];}));
  }
  probe.remove();
  return out;
})()`;
await send("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await sleep(400);
console.log(JSON.stringify(await evalx(expr),null,1));
ws.close();chrome.kill();
