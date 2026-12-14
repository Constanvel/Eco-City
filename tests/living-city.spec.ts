import { test, expect } from "@playwright/test";
import type { Scene, InstancedMesh } from "three";
import { spots } from "../src/catalog";

declare global {
  interface Window {
    __THREE_DEVTOOLS__: EventTarget;
    citySample: () => {
      population: number;
      x: number;
      z: number;
      version: number;
      disposed: boolean;
    };
  }
}

const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  // Observe real GPU buffers via Three's built-in observation event. No
  // diagnostics, controls or globals need to ship with the application.
  await page.addInitScript(() => {
    window.__THREE_DEVTOOLS__ = new EventTarget();
    window.__THREE_DEVTOOLS__.addEventListener("observe", (e) => {
      const scene = (e as CustomEvent<Scene>).detail;
      if (!scene.isScene) return;
      let disposed = false;
      let batch: InstancedMesh | undefined;
      scene.onAfterRender = () => {
        const mesh = scene.getObjectByName("Langkah") as
          InstancedMesh | undefined;
        if (mesh && mesh !== batch) {
          disposed = false;
          batch = mesh;
          mesh.addEventListener("dispose", () => {
            if (batch === mesh) disposed = true;
          });
        }
      };
      window.citySample = () => ({
        population: batch?.count ?? 0,
        x: batch?.instanceMatrix.array[12] ?? 0,
        z: batch?.instanceMatrix.array[14] ?? 0,
        version: batch?.instanceMatrix.version ?? 0,
        disposed,
      });
    });
  });
  await page.goto("/");
  await page.getByText("Lewati Perkenalan").click();
  await expect
    .poll(() => page.evaluate(() => window.citySample?.().population))
    .toBe(27);
});
test.afterEach(() => expect(errors).toEqual([]));

test("live instance movement, pause, reduced motion and teardown", async ({
  page: p,
}) => {
  const read = () => p.evaluate(() => window.citySample());
  const stable = async () => {
    const before = await read();
    await p.waitForTimeout(520);
    expect(await read()).toEqual(before);
  };
  await stable();
  await p.emulateMedia({ reducedMotion: "no-preference" });
  const first = await read();
  await expect.poll(async () => (await read()).x).not.toBe(first.x);
  // Collector 0 starts at the bank entrance on its southern promenade.
  const moved = await read();
  expect(moved.z).toBeCloseTo(12.69, 1);
  await p.getByTitle("Jeda animasi kota").click();
  await expect(p.getByTitle("Lanjutkan animasi kota")).toBeVisible();
  await stable();
  await p.getByTitle("Mode hemat grafis").click();
  await expect.poll(async () => (await read()).population).toBe(9);
  await p.getByTitle("Lanjutkan animasi kota").press("Enter");
  const low = await read();
  await expect
    .poll(async () => (await read()).version)
    .toBeGreaterThan(low.version);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await expect(p.getByTitle("Jeda animasi kota")).toHaveCount(0);
  await stable();
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.locator(".city-pass").click();
  await expect(p.locator(".world canvas")).toHaveCount(0);
  await expect.poll(async () => (await read()).disposed).toBe(true);
  await stable();
  expect(
    await p.evaluate(() => localStorage.getItem("ecocity-showcase-v1")),
  ).toBeNull();
  await p.goBack();
  await expect(p.locator(".world canvas")).toHaveCount(1);
  await expect.poll(async () => (await read()).population).toBe(27);
});

test("landmark actions stay reachable in both modes and through resize", async ({
  page: p,
}) => {
  const find = p.getByLabel("Cari lokasi");
  for (const [width, height] of [
    [320, 568],
    [360, 740],
    [390, 844],
    [768, 1024],
    [850, 670],
    [851, 670],
    [1024, 720],
    [1280, 800],
    [1440, 940],
    [1920, 1080],
    [844, 390],
    [640, 360],
  ]) {
    await p.setViewportSize({ width, height });
    await expect(p.locator(".world canvas")).toBeVisible();
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await expect(find).toBeVisible();
  }
  await p.setViewportSize({ width: 390, height: 844 });
  for (const mode of ["standard", "economy"]) {
    if (mode === "economy") {
      await p.setViewportSize({ width: 1440, height: 940 });
      await p.getByTitle("Mode hemat grafis").click();
      await p.getByTitle("Layar penuh", { exact: true }).click();
    }
    for (const spot of spots) {
      await find.fill(spot.title);
      await find.press("Enter");
      await expect(p.locator(".place h2")).toHaveText(spot.title);
      await expect(p.locator(".place a")).toHaveAttribute(
        "href",
        "#/" + (spot.key === "garden" ? "learn" : spot.key),
      );
      await p.getByLabel("Tutup lokasi").click();
    }
  }
  await p.keyboard.press("Escape");
  await p.getByTitle("Atur ulang kamera").click();
  await expect(p.locator(".city-pass")).toBeVisible();
});
