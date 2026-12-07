import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const BASE = "http://127.0.0.1:4173";
const PORT = 9354;
const PROFILE = "E:/school-website/easy-school/shots/chrome-contact-audit";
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
  `${BASE}/contact`,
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
  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.exception?.description ?? "eval failed");
  }
  return result.result.value;
}
async function navigate(url) {
  await send("Page.navigate", { url });
  await sleep(2200);
}

await send("Page.enable");
await send("Runtime.enable");
await sleep(3000);

const measure = `(() => {
  const vw = innerWidth;
  const offenders = [...document.querySelectorAll('body *')]
    .filter((el) => {
      const s = getComputedStyle(el);
      if (s.position === 'fixed' || s.display === 'none') return false;
      const r = el.getBoundingClientRect();
      return r.width > 2 && (r.right > vw + 1 || r.left < -1);
    })
    .slice(0, 20)
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { tag: el.tagName, cls: String(el.className).slice(0, 70), left: Math.round(r.left), right: Math.round(r.right) };
    });
  const targets = [...document.querySelectorAll('a,button,summary,input,textarea,select')]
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
  const hero = document.querySelector('.contact-hero-grid');
  const wrap = document.querySelector('.contact-demo-wrap');
  const intro = document.querySelector('.contact-intro');
  const card = document.querySelector('.contact-form-card');
  const form = document.querySelector('.contact-form');
  const h1 = document.querySelector('.contact-hero h1');
  const h1Em = document.querySelector('.contact-hero h1 em');
  const h2 = document.querySelector('.contact-intro h2');
  const homeButton = document.querySelector('.contact-hero .button-3d');
  const formButton = document.querySelector('.contact-submit .button');
  const cols = (el) => el ? getComputedStyle(el).gridTemplateColumns : null;
  const shadow = (el) => el ? getComputedStyle(el).boxShadow : null;
  const rect = (el) => el ? { left: Math.round(el.getBoundingClientRect().left), width: Math.round(el.getBoundingClientRect().width) } : null;
  return {
    vw,
    docHeight: document.documentElement.scrollHeight,
    scrollWidth: document.documentElement.scrollWidth,
    offenders,
    targets,
    h1: h1 ? h1.textContent.trim() : null,
    h2: h2 ? h2.textContent.trim() : null,
    h1EmColor: h1Em ? getComputedStyle(h1Em).color : null,
    amber: getComputedStyle(document.querySelector('.contact-page')).getPropertyValue('--home-amber').trim(),
    heroCols: cols(hero),
    wrapWidth: rect(wrap),
    cardWidth: rect(card),
    introAlign: intro ? getComputedStyle(intro).textAlign : null,
    cardBg: card ? getComputedStyle(card).backgroundColor : null,
    formGrid: form ? cols(form.querySelector('.contact-form-grid')) : null,
    inputMinHeight: form ? getComputedStyle(form.querySelector('input')).minHeight : null,
    autoWidth: formButton ? Math.round(formButton.getBoundingClientRect().width) : null,
    hasSteps: !!document.querySelector('.contact-steps'),
    hasMessage: !!form?.elements.namedItem('message'),
    heroButton: homeButton ? { text: homeButton.textContent.trim(), shadow: shadow(homeButton), transform: getComputedStyle(homeButton).transform, background: getComputedStyle(homeButton).backgroundImage, color: getComputedStyle(homeButton).color } : null,
    formButton: formButton ? { text: formButton.textContent.trim(), shadow: shadow(formButton), h: Math.round(formButton.getBoundingClientRect().height), background: getComputedStyle(formButton).backgroundImage, color: getComputedStyle(formButton).color, fontWeight: getComputedStyle(formButton).fontWeight } : null,
    contactText: document.querySelector('.contact-page')?.innerText ?? '',
    dark: document.documentElement.classList.contains('dark'),
  };
})()`;

const report = {};
for (const [name, width, height] of [
  ["1440", 1440, 1000],
  ["1024", 1024, 900],
  ["768", 768, 1024],
  ["390", 390, 844],
  ["360", 360, 800],
  ["320", 320, 760],
]) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  await sleep(600);
  report[name] = await evaluate(measure);
}

// Validation + success behaviour at mobile width.
await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 1,
  mobile: true,
});
await sleep(400);
await evaluate(`document.querySelector('.contact-form button[type="submit"]').click()`);
await sleep(600);
const invalid = await evaluate(`(() => {
  const form = document.querySelector('.contact-form');
  return {
    errors: [...form.querySelectorAll('.field-error')].map((el) => el.textContent.trim()),
    invalidFields: form.querySelectorAll('[aria-invalid="true"]').length,
    active: document.activeElement?.id ?? null,
    success: !!document.querySelector('.contact-success'),
  };
})()`);
await evaluate(`(() => {
  const form = document.querySelector('.contact-form');
  const values = {
    fullName: 'Ayesha Khan',
    email: 'ayesha@example.com',
    phone: '+92 300 1234567',
    city: 'Islamabad',
    schoolName: 'Al Noor School',
    message: 'Two campuses and around 600 students.',
  };
  for (const [name, value] of Object.entries(values)) {
    const field = form.elements.namedItem(name);
    if (field instanceof HTMLElement) {
      const proto = field instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, 'value').set.call(field, value);
      field.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
  form.querySelector('button[type="submit"]').click();
  return true;
})()`);
await sleep(700);
const valid = await evaluate(`(() => ({
  success: !!document.querySelector('.contact-success'),
  heading: document.querySelector('.contact-success h3')?.textContent.trim() ?? null,
  text: document.querySelector('.contact-success p')?.textContent.trim() ?? null,
}))()`);

// Dark mode contact page.
await navigate(`${BASE}/contact`);
await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 1,
  mobile: true,
});
await sleep(500);
await evaluate("document.documentElement.classList.add('dark')");
await sleep(500);
report.darkMode = await evaluate(measure);
await evaluate("document.documentElement.classList.remove('dark')");

// Home hero button check.
await navigate(`${BASE}/`);
await send("Emulation.setDeviceMetricsOverride", {
  width: 1440,
  height: 1000,
  deviceScaleFactor: 1,
  mobile: false,
});
await sleep(700);
const home = await evaluate(`(() => {
  const button = document.querySelector('.hero-actions .button');
  return {
    text: button?.textContent.trim() ?? null,
    href: button?.getAttribute('href') ?? null,
    className: button?.className ?? null,
    shadow: button ? getComputedStyle(button).boxShadow : null,
    transform: button ? getComputedStyle(button).transform : null,
    background: button ? getComputedStyle(button).backgroundImage : null,
    color: button ? getComputedStyle(button).color : null,
    scrollWidth: document.documentElement.scrollWidth,
    vw: innerWidth,
  };
})()`);

const output = { report, invalid, valid, home };
writeFileSync(
  "E:/school-website/easy-school/shots/contact-audit.json",
  JSON.stringify(output, null, 2),
);
console.log(
  JSON.stringify(
    {
      widths: Object.fromEntries(
        Object.entries(report).map(([k, v]) => [
          k,
          {
            doc: v.docHeight,
            scrollW: v.scrollWidth,
            offenders: v.offenders.length,
            targets: v.targets.length,
            heroCols: v.heroCols,
            wrapWidth: v.wrapWidth,
            cardWidth: v.cardWidth,
            introAlign: v.introAlign,
            formGrid: v.formGrid,
            autoWidth: v.autoWidth,
            hasSteps: v.hasSteps,
            hasMessage: v.hasMessage,
            dark: v.dark,
          },
        ]),
      ),
      invalid,
      valid,
      home,
    },
    null,
    2,
  ),
);
ws.close();
chrome.kill();
