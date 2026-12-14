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
await page.getByRole("button", { name: "Lewati Perkenalan" }).click();
await page.locator(".marker").first().waitFor({ state: "attached" });
await page.waitForTimeout(1400);
for (let mode of ["default", "economy"]) {
  if (mode === "economy") await page.getByTitle("Mode hemat grafis").click();
  await page.waitForTimeout(1200);
  // Start on the canvas, never on an interactive location label.
  const [x, y] = await page.evaluate(() => {
    for (let y = 400; y <= 610; y += 30)
      for (let x = 710; x <= 970; x += 40)
        if (document.elementFromPoint(x, y) instanceof HTMLCanvasElement)
          return [x, y];
    throw Error("No visible area for orbit drag");
  });
  await page.mouse.move(x, y);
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
    await page.mouse.move(x + 120 * Math.sin((Date.now() - start) * 0.002), y);
  if (!(await page.evaluate(() => window.metrics.positions.size > 1)))
    throw Error("Camera did not move");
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
