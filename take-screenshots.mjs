// Run from the project root: node take-screenshots.mjs
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

// Sites that should be captured in dark mode.
const dark = new Set(["stunk", "ibrid"]);

const sites = {
  stunk: "https://stunk.dev",
  buzzable: "https://buzzable.com",
  ibrid: "https://useibrid.com",
  "nester-verify": "https://nesterverify.com/",
  "farms-mart": "https://olanrewaju-farms-mart.vercel.app/",
  mastan: "https://mastan-app.vercel.app/",
};

mkdirSync("public/projects", { recursive: true });
const browser = await chromium.launch();
for (const [name, url] of Object.entries(sites)) {
  const isDark = dark.has(name);
  const page = await browser.newPage({
    colorScheme: isDark ? "dark" : "light",
    viewport: { width: 1440, height: 900 },
  });
  if (isDark) {
    // Covers common theme storage keys for sites that ignore the OS setting.
    await page.addInitScript(() => {
      for (const key of ["theme", "vueuse-color-scheme", "vitepress-theme-appearance", "starlight-theme", "color-theme", "chakra-ui-color-mode"]) {
        localStorage.setItem(key, "dark");
      }
    });
  }
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(1500);
    if (isDark) {
      const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      console.log(name, "background", bg);
    }
    await page.screenshot({ path: `public/projects/${name}.png` });
    console.log("saved", name);
  } catch (e) {
    console.log("failed", name, e.message.split("\n")[0]);
  }
  await page.close();
}
await browser.close();
