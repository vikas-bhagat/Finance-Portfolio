import { chromium } from "playwright";

const URL = process.env.TARGET_URL ?? "https://finance-portfolio-hazel.vercel.app";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });

const consoleErrors = [];
const pageErrors = [];
const failedRequests = [];

page.on("console", (msg) => {
  if (msg.type() === "error") consoleErrors.push(msg.text().slice(0, 300));
});
page.on("pageerror", (err) => pageErrors.push(String(err).slice(0, 300)));
page.on("requestfailed", (req) =>
  failedRequests.push(`${req.url()} :: ${req.failure()?.errorText}`)
);

await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(3500);

const result = await page.evaluate(() => {
  const vis = (el) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none";
  };
  return {
    title: document.title,
    h1: document.querySelector("h1")?.innerText?.replace(/\n/g, " ") ?? "(none)",
    h1Visible: vis(document.querySelector("h1")),
    bodyTextLength: document.body.innerText.length,
    sections: ["home", "about", "journey", "projects", "skills", "lab", "experience", "education", "contact", "resume"]
      .map((id) => ({ id, present: !!document.getElementById(id) })),
    navLinks: document.querySelectorAll('nav a').length,
    canvas3d: !!document.querySelector("canvas"),
    profileImg: Array.from(document.querySelectorAll("img")).map((i) => ({
      alt: i.alt,
      loaded: i.complete && i.naturalWidth > 0,
    })),
    buttons: {
      exploreWork: !!Array.from(document.querySelectorAll("a")).find((a) => a.textContent.includes("EXPLORE MY WORK")),
      resume: !!Array.from(document.querySelectorAll("a")).find((a) => a.getAttribute("href") === "/Vikas-Bhagat-Resume-KMS%20(1).pdf"),
      mailto: !!Array.from(document.querySelectorAll("a")).find((a) => a.href.startsWith("mailto:vikasbhagat3011@gmail.com")),
      linkedin: !!Array.from(document.querySelectorAll("a")).find((a) => a.href === "https://www.linkedin.com/in/vikas-bhagat-/"),
      phone: !!Array.from(document.querySelectorAll("a")).find((a) => a.href.startsWith("tel:")),
    },
    financeLabKpi: document.body.innerText.includes("NIFTY 50"),
    skillGroups: document.querySelectorAll("#skills h3").length,
    projectCount: document.querySelectorAll("#projects article").length,
  };
});

// test navigation click
await page.click('a[href="#projects"]');
await page.waitForTimeout(1200);
result.navScrollWorks = await page.evaluate(() => window.scrollY > 500);

console.log(JSON.stringify(result, null, 2));
console.log("--- CONSOLE ERRORS:", consoleErrors.length ? "" : "none");
consoleErrors.forEach((e) => console.log("  •", e));
console.log("--- PAGE ERRORS (crashes):", pageErrors.length ? "" : "none");
pageErrors.forEach((e) => console.log("  •", e));
console.log("--- FAILED REQUESTS:", failedRequests.length ? "" : "none");
failedRequests.forEach((f) => console.log("  •", f));

await browser.close();
