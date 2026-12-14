import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: "msedge",
  args: ["--enable-gpu"],
});
const port = process.argv[2] ?? "4181";
try {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 940 },
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });
  const cdp = await p.context().newCDPSession(p);
  await cdp.send("Performance.enable");
  const metrics = async () =>
    Object.fromEntries(
      (await cdp.send("Performance.getMetrics")).metrics.map((m) => [
        m.name,
        m.value,
      ]),
    );
  await p.addInitScript(() => {
    // Instrument the renderer in the isolated browser only.
    window.__THREE_DEVTOOLS__ = new EventTarget();
    window.__THREE_DEVTOOLS__.addEventListener("observe", ({ detail: r }) => {
      if (!r.isWebGLRenderer) return;
      const render = r.render.bind(r);
      window.samples = [];
      r.render = (scene, camera) => {
        const t = performance.now();
        render(scene, camera);
        window.samples.push({
          t,
          calls: r.info.render.calls,
          triangles: r.info.render.triangles,
          submit: performance.now() - t,
          geometries: r.info.memory.geometries,
          textures: r.info.memory.textures,
          x: camera.position.x,
          dpr: r.getPixelRatio(),
        });
      };
    });
  });
  await p.goto("http://127.0.0.1:" + port + "/");
  await p.getByRole("button", { name: "Lewati Perkenalan" }).click();
  await p.locator(".marker:visible").first().waitFor();
  await p.waitForTimeout(1800);
  console.log(
    browser.version(),
    await p.evaluate(() => {
      const gl = document.querySelector(".world canvas").getContext("webgl2");
      const info = gl.getExtension("WEBGL_debug_renderer_info");
      return info
        ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL)
        : gl.getParameter(gl.RENDERER);
    }),
  );
  for (const mode of ["standard", "economy"]) {
    if (mode === "economy") await p.getByTitle("Mode hemat grafis").click();
    for (let run = 1; run <= Number(process.argv[3] ?? 3); run++) {
      await p.getByTitle("Atur ulang kamera").click();
      await p.waitForTimeout(1550);
      const [x, y] = await p.evaluate(() => {
        for (let y = 405; y < 610; y += 30)
          for (let x = 710; x <= 970; x += 40)
            if (document.elementFromPoint(x, y) instanceof HTMLCanvasElement)
              return [x, y];
        throw Error("No canvas for drag");
      });
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x + 5, y);
      await p.waitForTimeout(120);
      await p.evaluate(() => (window.samples.length = 0));
      const start = await metrics(),
        time = Date.now();
      while (Date.now() - time < 5000)
        await p.mouse.move(x + 120 * Math.sin((Date.now() - time) * 0.002), y);
      const end = await metrics(),
        rows = await p.evaluate(() => window.samples.slice());
      await p.mouse.up();
      if (new Set(rows.map((r) => r.x)).size < 3)
        throw Error("Camera did not move");
      const quantile = (a, q = 0.5) =>
        +a.sort((l, r) => l - r)[Math.ceil(a.length * q) - 1].toFixed(2);
      const intervals = rows.slice(1).map((v, i) => v.t - rows[i].t);
      const median = (key) => quantile(rows.map((r) => r[key]));
      console.log(
        JSON.stringify({
          mode,
          run,
          frames: rows.length,
          ms: +(rows.at(-1).t - rows[0].t).toFixed(1),
          median: quantile(intervals),
          p95: quantile(intervals, 0.95),
          calls: median("calls"),
          tri: median("triangles"),
          geo: median("geometries"),
          tex: median("textures"),
          dpr: median("dpr"),
          submit: median("submit"),
          scriptMs: Math.round(
            1000 * (end.ScriptDuration - start.ScriptDuration),
          ),
          heapMB: +(end.JSHeapUsedSize / 1e6).toFixed(1),
        }),
      );
    }
  }
} finally {
  await browser.close();
}
