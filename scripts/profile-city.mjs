import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: "msedge",
  args: ["--enable-gpu"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 940 } });
console.log(browser.version());
await page.addInitScript(() => {
  const proto = WebGL2RenderingContext.prototype,
    draw = proto.drawElementsInstanced;
  window.drawn = false;
  proto.drawElementsInstanced = function (...args) {
    window.drawn = true;
    return draw.apply(this, args);
  };
});
await page.goto("http://127.0.0.1:4181/");
await page.locator(".marker").first().waitFor({ state: "attached" });
await page.waitForTimeout(1400);
for (let mode of ["default", "economy"]) {
  if (mode === "economy") await page.getByTitle("Mode hemat grafis").click();
  await page.waitForTimeout(1200);
  await page.mouse.move(725, 370);
  await page.mouse.down();
  await page.evaluate(() => {
    window.metrics = {
      start: performance.now(),
      count: 0,
      positions: new Set(),
      active: true,
    };
    function sample() {
      const m = window.metrics;
      if (!m.active) return;
      if (window.drawn) m.count++;
      m.positions.add(document.querySelector(".marker").style.transform);
      window.drawn = false;
      requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  });
  const start = Date.now();
  while (Date.now() - start < 5000)
    await page.mouse.move(
      725 + 120 * Math.sin((Date.now() - start) * 0.002),
      370,
    );
  console.log(
    mode,
    await page.evaluate(() => {
      const m = window.metrics;
      m.active = false;
      return [m.count, performance.now() - m.start, m.positions.size];
    }),
  );
  await page.mouse.up();
}
await browser.close();
