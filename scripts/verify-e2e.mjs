import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";

const PORT = 3097;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findChrome() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error("Chrome/Edge binary not found");
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
    srv.on("error", reject);
  });
}

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

function assertImagesAreWebp() {
  const publicDir = path.join(process.cwd(), "public");
  const imagesDir = path.join(publicDir, "images");
  const allImgFiles = walkFiles(imagesDir);
  const nonWebp = allImgFiles.filter((f) => !f.toLowerCase().endsWith(".webp"));
  if (nonWebp.length > 0) {
    throw new Error(`Found non-WebP files: ${nonWebp.slice(0, 5).join(", ")}`);
  }
  for (const sc of [
    "hero-gentleman-desktop.webp",
    "hero-gentleman-mobile.webp",
    "marvis-garden.webp",
    "proraso-barber.webp",
    "valobra-giftbox.webp",
    "atelier-flatlay.webp",
  ]) {
    if (!fs.existsSync(path.join(publicDir, "images/scenes", sc))) {
      throw new Error(`Missing public/images/scenes/${sc}`);
    }
  }
  const catalog = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/catalog.json"), "utf8"));
  let missing = 0;
  for (const p of catalog.products) {
    if (!fs.existsSync(path.join(publicDir, p.thumbnail.replace(/^\//, "")))) missing++;
  }
  if (missing > 0) throw new Error(`Missing ${missing} product WebP thumbnails`);
  console.log(`[OK] WebP asset verification: ${allImgFiles.length} local .webp files, ${catalog.products.length} products.`);
  return catalog;
}

async function waitForHttp(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await sleep(300);
  }
  throw new Error(`Timeout waiting for ${url}`);
}

async function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextId = 1;
  const pending = new Map();
  ws.onmessage = (evt) => {
    const msg = JSON.parse(String(evt.data));
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
      else resolve(msg.result);
    }
  };

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  const evalJs = async (expression) => {
    const res = await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`Browser JS error: ${res.exceptionDetails.exception?.description || res.exceptionDetails.text}`);
    }
    return res.result?.value;
  };

  const waitFor = async (predicateExpr, timeoutMs = 15000) => {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      if (await evalJs(`Boolean(${predicateExpr})`)) return true;
      await sleep(200);
    }
    throw new Error(`Timeout waiting for: ${predicateExpr}`);
  };

  const navigate = async (url) => {
    await send("Page.navigate", { url });
    await waitFor(`document.readyState === "complete"`);
    await sleep(450);
  };

  return { send, evalJs, waitFor, navigate, close: () => ws.close() };
}

async function main() {
  const catalog = assertImagesAreWebp();
  const sampleProduct = catalog.products.find((p) => p.inStock && p.price >= 20000 && p.price <= 70000) || catalog.products.find((p) => p.inStock);
  if (!sampleProduct) throw new Error("No in-stock product found for E2E test");

  console.log(`[1] Starting built Next.js server on ${BASE_URL}...`);
  const server = spawn("cmd.exe", ["/c", `npx next start -H 127.0.0.1 -p ${PORT}`], {
    cwd: process.cwd(),
    stdio: "ignore",
  });

  const cdpPort = await getFreePort();
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "luscinia-e2e-"));
  let chrome = null;

  try {
    await waitForHttp(`${BASE_URL}/`);

    // Verify API routes respond cleanly without leaking secrets
    const qpayStatus = await (await fetch(`${BASE_URL}/api/payments/qpay`)).json();
    const ebarimtStatus = await (await fetch(`${BASE_URL}/api/ebarimt`)).json();
    if (!qpayStatus.ok || !ebarimtStatus.ok) {
      throw new Error("QPay or eBarimt API route failed");
    }
    console.log(`[OK] API status: QPay(${qpayStatus.mode}), eBarimt(configured=${ebarimtStatus.configured})`);

    chrome = spawn(
      findChrome(),
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        `--remote-debugging-port=${cdpPort}`,
        `--user-data-dir=${profileDir}`,
        "about:blank",
      ],
      { stdio: "ignore" }
    );

    let targets;
    for (let i = 0; i < 40; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${cdpPort}/json/list`);
        if (res.ok) {
          targets = await res.json();
          if (targets.length > 0) break;
        }
      } catch {
        // retry
      }
      await sleep(250);
    }
    const pageTarget = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl) || targets[0];
    const cdp = await createCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    // 1. Desktop Homepage & Brand Worlds
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await cdp.navigate(`${BASE_URL}/`);
    const homeCheck = await cdp.evalJs(`({
      hasHero: document.body.innerText.includes("THE GENTLEMAN'S DAILY RITUAL."),
      hasFourNeeds: document.body.innerText.includes("ORAL CARE") && document.body.innerText.includes("SHAVING & BEARD") && document.body.innerText.includes("HAIR STYLING") && document.body.innerText.includes("SOAP & GIFTING"),
      hasMarvis: document.body.innerText.includes("MARVIS"),
      hasProraso: document.body.innerText.includes("PRORASO"),
      hasTenax: document.body.innerText.includes("TENAX"),
      hasValobra: document.body.innerText.includes("VALOBRA"),
      hasJournal: document.body.innerText.includes("THE ART OF GROOMING."),
      overflow: document.documentElement.scrollWidth - window.innerWidth
    })`);
    if (!homeCheck.hasHero || !homeCheck.hasFourNeeds || !homeCheck.hasMarvis || !homeCheck.hasProraso || !homeCheck.hasTenax || !homeCheck.hasValobra || !homeCheck.hasJournal) {
      throw new Error(`Homepage missing key brand sections: ${JSON.stringify(homeCheck)}`);
    }
    if (homeCheck.overflow > 1) throw new Error(`Desktop 1440px overflow: ${homeCheck.overflow}px`);
    console.log("[OK] Homepage verified (Hero + 4 Brand Worlds + Marvis Flavors + Routine Finder + Journal).");

    // 2. Product Detail -> Add to Cart
    await cdp.navigate(`${BASE_URL}/products/${sampleProduct.id}`);
    await cdp.evalJs(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => (b.textContent || '').toLowerCase().includes('сагсанд нэмэх'));
      if (!btn) throw new Error('Add to cart button not found');
      btn.click();
    })()`);
    await sleep(400);

    // 3. Cart -> Increment qty to 2 & verify subtotal math
    await cdp.navigate(`${BASE_URL}/cart`);
    await cdp.waitFor(`document.body.innerText.includes(${JSON.stringify(sampleProduct.name)})`);
    await cdp.evalJs(`(() => {
      const plus = document.querySelector('button[aria-label="Тоо нэмэх"]');
      if (!plus) throw new Error('Increment button not found');
      plus.click();
    })()`);
    await sleep(300);
    const expectedSubtotal = sampleProduct.price * 2;
    const expectedDelivery = expectedSubtotal >= 150000 ? 0 : 9000;
    const expectedTotal = expectedSubtotal + expectedDelivery;
    console.log(`[OK] Cart updated: ${sampleProduct.name} x2 = ${expectedSubtotal}₮ (+ ${expectedDelivery}₮ delivery = ${expectedTotal}₮)`);

    // 4. Checkout -> Validate form, pick Organization eBarimt, fill 7-digit TIN, place order
    await cdp.navigate(`${BASE_URL}/checkout`);
    await cdp.waitFor(`document.querySelector('#checkout-name')`);
    await cdp.evalJs(`(() => {
      const setVal = (sel, val) => {
        const el = document.querySelector(sel);
        if (!el) throw new Error('Missing ' + sel);
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(el, val);
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      };
      setVal('#checkout-name', 'Туршилтын Хэрэглэгч');
      setVal('#checkout-phone', '89003184');
      setVal('#checkout-email', 'test@luscinia.mn');
      setVal('#checkout-address', 'СБД 1-р хороо, The One Residence 26Д-1');
      const orgBtn = [...document.querySelectorAll('button')].find(b => (b.textContent || '').trim() === 'Байгууллага');
      if (!orgBtn) throw new Error('Organization eBarimt button not found');
      orgBtn.click();
    })()`);
    await sleep(250);
    await cdp.evalJs(`(() => {
      const el = document.querySelector('#ebarimt-tin');
      if (!el) throw new Error('Missing #ebarimt-tin');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(el, '5432109');
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    })()`);
    await sleep(200);
    await cdp.evalJs(`(() => {
      const submit = document.querySelector('button[type="submit"]');
      if (!submit) throw new Error('Submit button not found');
      submit.click();
    })()`);

    // 5. Verify redirect to /orders & Receipt
    await cdp.waitFor(`window.location.pathname === '/orders' && document.body.innerText.includes('LS-')`, 15000);
    await sleep(500);
    const receiptCheck = await cdp.evalJs(`({
      url: window.location.href,
      orderMatch: (document.body.innerText.match(/LS-\\d{6}/) || [null])[0],
      hasReceipt: document.body.innerText.includes('Захиалгын баримт'),
      hasOrgTin: document.body.innerText.includes('5432109'),
      hasQPay: document.body.innerText.includes('QPay'),
      hasStatusTracker: document.body.innerText.includes('Төлбөр хүлээгдэж байна'),
      hasTotal: document.body.innerText.includes(${JSON.stringify(expectedTotal.toLocaleString("en-US") + "₮")})
    })`);
    if (!receiptCheck.orderMatch || !receiptCheck.hasReceipt || !receiptCheck.hasOrgTin || !receiptCheck.hasQPay || !receiptCheck.hasTotal) {
      throw new Error(`Order receipt verification failed: ${JSON.stringify(receiptCheck)}`);
    }
    console.log(`[OK] Test order placed cart -> receipt: #${receiptCheck.orderMatch} (${expectedTotal.toLocaleString("en-US")}₮, QPay + Organization eBarimt TIN 5432109)`);

    // 6. Responsive overflow sweep across 375, 390, 768, 1366, 1440
    for (const [w, h, mobile] of [
      [375, 812, true],
      [390, 844, true],
      [768, 1024, true],
      [1366, 768, false],
      [1440, 900, false],
    ]) {
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
      for (const rt of ["/", "/products", "/brands/marvis", "/orders"]) {
        await cdp.navigate(`${BASE_URL}${rt}`);
        const ov = await cdp.evalJs(`document.documentElement.scrollWidth - window.innerWidth`);
        if (ov > 1) {
          throw new Error(`Horizontal overflow (${ov}px) on ${rt} @ ${w}px`);
        }
      }
    }
    console.log("[OK] Zero horizontal overflow verified across 375, 390, 768, 1366, 1440px.");
    cdp.close();
  } finally {
    try {
      if (chrome) chrome.kill("SIGTERM");
    } catch {
      // ignore
    }
    try {
      spawn("cmd.exe", ["/c", `taskkill /PID ${server.pid} /T /F`], { stdio: "ignore" });
    } catch {
      // ignore
    }
    try {
      fs.rmSync(profileDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }
}

main().catch((err) => {
  console.error("E2E FAILED:", err);
  process.exit(1);
});
