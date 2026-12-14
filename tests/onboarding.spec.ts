import { test, expect, type Page } from "@playwright/test";

test.describe("touch and adaptive layout", () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  });
  test("portrait, landscape, tablet, split view and desktop breakpoints", async ({
    page: p,
  }) => {
    const sizes = [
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
      [390, 844],
    ];
    async function audit() {
      for (const [width, height] of sizes) {
        await p.setViewportSize({ width, height });
        const result = await p.evaluate(() => {
          const rect = (s: string) =>
            document.querySelector(s)?.getBoundingClientRect();
          const guide = rect(".city-guide"),
            dock = rect(".dock"),
            viewport = document.querySelector(".viewport");
          const text = [
            ...document.querySelectorAll<HTMLElement>(
              ".guide-actions button,.guide-actions a,.arrival button,.narrative h1,.guidance",
            ),
          ];
          return {
            overflow:
              Math.max(
                document.documentElement.scrollWidth,
                viewport?.scrollWidth || 0,
              ) > innerWidth,
            clipped: text.some((t) => t.scrollWidth > t.clientWidth + 1),
            overlaps:
              !!guide &&
              (rect(".explorer")!.bottom > guide.top + 1 ||
                (!!dock?.width &&
                  viewport!.getBoundingClientRect().bottom > dock.top)),
            dock: dock ? !!dock.width : innerWidth <= 850,
            header: rect("header .actions")?.right ?? 0,
          };
        });
        expect(
          result.overflow || result.clipped || result.overlaps,
          width + " " + JSON.stringify(result),
        ).toBe(false);
        expect(result.header).toBeLessThanOrEqual(width + 1);
        expect(result.dock).toBe(width <= 850);
      }
    }
    await p.goto("/");
    await expect(p.locator(".chapter")).toHaveCSS("animation-name", "none");
    for (let i = 0; i < 4; i++) {
      await audit();
      await p.locator(".departure .primary").tap();
    }
    await expect(p.locator(".marker:visible").first()).toBeVisible();
    await p.locator(".city-guide .primary").tap();
    await expect(p.getByText(/Geser dengan satu jari/)).toBeVisible();
    await p.getByTitle("Perbesar").tap();
    await expect(p.locator(".guidance")).toContainText("kameranya bergerak");
    await p.getByTitle("Atur ulang kamera").tap();
    await p.locator(".city-guide .primary").tap();
    await p.locator("[data-beacon]").tap();
    await expect(p.locator(".place")).toBeVisible();
    await p.locator(".city-guide .primary").tap();
    await p.locator(".city-guide .primary").tap();
    await audit();
    await p.getByText("Jelajahi Sendiri", { exact: true }).tap();
    await expect(p.locator(".guide-help")).toBeVisible();
  });
});

const key = "ecocity-onboarding-v1";
const demo = "ecocity-showcase-v1";
const errors: string[] = [];
test.beforeEach(({ page }) => {
  errors.length = 0;
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
});
test.afterEach(() => expect(errors).toEqual([]));
const snapshot = (p: Page, k = demo) =>
  p.evaluate((name) => localStorage.getItem(name), k);
const next = (p: Page) => p.locator(".city-guide .primary").click();
async function replay(p: Page, what = "panduan kota") {
  await p.getByLabel("Panduan EcoCity").click();
  await p.getByText("Ulangi " + what, { exact: true }).click();
}

test("first visit, discovery, resume, orbit, live landmark and guest lesson", async ({
  page: p,
}) => {
  const requests: string[] = [];
  p.on("request", (r) => requests.push(r.url()));
  await p.goto("/");
  await expect(p.getByRole("heading")).toContainText("Selamat datang");
  await expect(p.locator("canvas")).toHaveCount(0);
  await p.getByText("Mulai Petualangan").click();
  await p.getByRole("button", { name: "Bank Sampah" }).click();
  await expect(p.getByRole("status")).toContainText("peta simulasi");
  await p.getByLabel("Bab sebelumnya").click();
  await p.locator(".departure .primary").click();
  await p.reload();
  await expect(p.locator(".arrival")).toHaveAttribute("data-chapter", "2");
  await p.locator(".departure .primary").click();
  await expect(p.locator(".tale li")).toHaveCount(3);
  await p.locator(".departure .primary").click();
  expect(requests.some((url) => /\/City-.+js/.test(url))).toBe(false);
  await p.getByText("Masuk ke EcoCity").click();
  await expect(p.locator(".world canvas")).toHaveCount(1);
  await expect(p.locator(".marker").first()).toBeVisible();
  await next(p);
  const point = await p.evaluate(() => {
    for (let y = 365; y < 640; y += 20)
      for (let x = 470; x < 1030; x += 20)
        if (document.elementFromPoint(x, y) instanceof HTMLCanvasElement)
          return { x, y };
    throw Error("canvas inaccessible");
  });
  await p.mouse.move(point.x, point.y);
  await p.mouse.down();
  await p.mouse.move(point.x + 55, point.y, { steps: 4 });
  await p.mouse.up();
  await expect(p.locator(".guidance")).toContainText("kameranya bergerak");
  await next(p);
  await p.reload();
  await expect(p.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "3",
  );
  const marker = p.locator("[data-beacon]");
  await expect(marker).toHaveAccessibleName("Pusat Edukasi");
  await p.getByTitle("Mode hemat grafis").click();
  await p.getByTitle("Layar penuh", { exact: true }).click();
  await expect(p.locator(".city-guide")).toHaveCount(0);
  await p.keyboard.press("Escape");
  await marker.click();
  await expect(p.locator(".guidance")).toContainText("Pusat Edukasi ditemukan");
  await expect(p.locator(".place h2")).toHaveText("Pusat Edukasi");
  await next(p);
  await expect(p.locator(".city-pass")).toBeVisible();
  await next(p);
  await p.getByLabel("Langkah sebelumnya").click();
  await next(p);
  expect(JSON.parse((await snapshot(p, key))!)).toEqual({
    phase: "tour",
    step: 5,
  });
  await p.getByText("Mulai Belajar", { exact: true }).click();
  await expect(p).toHaveURL(/#\/learn$/);
  await expect(p.locator(".stop.now")).toBeVisible();
  expect(await snapshot(p)).toBeNull();
  expect(JSON.parse((await snapshot(p, key))!).phase).toBe("completed");
  await p.goBack();
  await expect(p.locator(".explorer")).toBeVisible();
  await expect(p.locator(".city-guide")).toHaveCount(0);
  await p.goForward();
  await expect(p.locator(".stop.now")).toBeVisible();
});

test("skip both parts, replay, Escape and complete by keyboard", async ({
  page: p,
}) => {
  await p.goto("/");
  await p.getByText("Lewati Perkenalan").click();
  await expect(p.locator(".guide-help")).toBeFocused();
  await expect(p.locator(".city-guide")).toHaveCount(0);
  await p.reload();
  await replay(p);
  await p.getByText("Lewati tur").click();
  await p.reload();
  await expect(p.locator(".city-guide")).toHaveCount(0);
  await replay(p, "perkenalan");
  await p.keyboard.press("Escape");
  await expect(p.locator(".guide-help")).toBeFocused();
  await p.keyboard.press("Enter");
  await p.getByText("Ulangi perkenalan").press("Enter");
  await expect(p.locator("h1")).toBeFocused();
  for (let i = 1; i <= 9; i++) {
    const target = p.locator(
      i <= 4
        ? ".departure .primary"
        : i === 9
          ? ".guide-actions .secondary"
          : ".city-guide .primary",
    );
    for (
      let j = 0;
      j < 10 && !(await target.evaluate((el) => el === document.activeElement));
      j++
    )
      await p.keyboard.press("Tab");
    await expect(target).toBeFocused();
    await p.keyboard.press("Enter");
  }
  await expect(p.locator(".guide-help")).toBeFocused();
  await p.reload();
  await expect(p.locator(".explorer")).toBeVisible();
  expect(JSON.parse((await snapshot(p, key))!).phase).toBe("completed");
});

test("deep links, old profile, replay preserves XP and switching does not restart", async ({
  page: p,
}) => {
  await p.goto("/#/learn");
  await expect(p.locator(".stop.now")).toBeVisible();
  await p.goto("/#/dashboard");
  await p.getByText("Masuk demo", { exact: true }).click();
  await p.goto("/#/learn");
  await p.locator(".stop.now").click();
  await p.locator(".exercise .answer").nth(1).click();
  await expect(p.getByRole("dialog")).toContainText("+10 XP");
  const before = await snapshot(p);
  expect(await snapshot(p, key)).toBeNull();
  await p.goto("/");
  await p.reload();
  await expect(p.locator(".city-pass")).toContainText("10 XP");
  await replay(p, "perkenalan");
  await p.getByText("Lewati Perkenalan").click();
  await replay(p);
  for (let i = 0; i < 5; i++) await next(p);
  await expect(p.locator(".passed")).toHaveCount(1);
  expect(await snapshot(p)).toBe(before);
  await p.goto("/#/profile");
  await p.getByText("Keluar", { exact: true }).click();
  await p.goto("/#/profile");
  await p.getByText("Daftar profil demo").click();
  await p.getByLabel("Nama samaran").fill("Kirana");
  await p.getByText("Daftar & masuk").click();
  await p.locator("header .brand").click();
  await expect(p.locator(".world")).toHaveAttribute("data-stage", "0");
  await expect(p.locator(".city-guide")).toHaveCount(0);
  await replay(p);
  await p.locator("header nav a").nth(1).click();
  await expect(p.locator(".stop.now")).toBeVisible();
  expect(JSON.parse((await snapshot(p, key))!).phase).toBe("skipped");
  await p.goBack();
  await expect(p.locator(".explorer")).toBeVisible();
  await expect(p.locator(".city-guide")).toHaveCount(0);
});

test("bad or unknown checkpoints fail open and disabled storage allows replay", async ({
  page: p,
}) => {
  await p.goto("/#/about");
  for (const bad of [
    "{",
    JSON.stringify({ phase: "intro", step: 9 }),
    JSON.stringify({ phase: "retired" }),
  ]) {
    await p.evaluate(([k, v]) => localStorage.setItem(k, v), [key, bad]);
    await p.goto("/");
    await p.reload();
    await expect(p.locator(".explorer")).toBeVisible();
    await expect(p.locator(".city-guide")).toHaveCount(0);
  }
  await p.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Blocked");
      },
    }),
  );
  await p.reload();
  await replay(p, "perkenalan");
  await p.getByText("Mulai Petualangan").click();
  await p.getByText("Lewati Perkenalan").click();
  await expect(p.locator(".explorer")).toBeVisible();
});

test("loading and unavailable WebGL allow list navigation or continuing without a target", async ({
  page: p,
}) => {
  let release!: () => void;
  const ready = new Promise<void>((resolve) => {
    release = resolve;
  });
  await p.route(/\/City-.*\.js$/, async (route) => {
    await ready;
    await route.continue();
  });
  await p.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (kind: string) {
        return kind.startsWith("webgl") ? null : get.call(this, kind as "2d");
      },
    });
  });
  await p.goto("/");
  for (let i = 0; i < 4; i++) await p.locator(".departure .primary").click();
  await expect(p.locator(".loading")).toHaveCount(1);
  await next(p);
  await next(p);
  await next(p);
  await expect(p.locator(".guidance")).toContainText("Jalur Belajar");
  release();
  await expect(p.locator(".fallback")).toBeVisible();
  await p.getByLabel("Langkah sebelumnya").click();
  await p.locator(".locations").getByText("Pusat Edukasi").click();
  await expect(p.locator(".guidance")).toContainText("ditemukan");
  await next(p);
  await next(p);
  await next(p);
  await expect(p.locator(".stop.now")).toBeVisible();
});
