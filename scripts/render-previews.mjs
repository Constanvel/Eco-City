import { chromium } from "playwright";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
mkdirSync("public", { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 1280, height: 720 },
  reducedMotion: "reduce",
});
await page.goto("http://localhost:5173/");
await page.getByRole("button", { name: "Lewati Perkenalan" }).click();
await page.locator(".marker").first().waitFor({ state: "attached" });
await page.addStyleTag({
  content:
    ".intro,.marker,.hint,.tools,.place,.explorer:before{display:none!important}.explorer{height:720px}",
});
for (const [file, i] of [
  ["overview", -1],
  ["park", 2],
  ["school", 0],
  ["houses", 4],
]) {
  if (i >= 0)
    await page
      .locator(".marker")
      .nth(i)
      .evaluate((el) => el.click());
  await page.waitForTimeout(1300);
  const data = await page.locator(".explorer").screenshot();
  await sharp(data)
    .resize(i < 0 ? 1280 : 900)
    .webp({ quality: 88 })
    .toFile("public/" + file + ".webp");
}
await browser.close();
