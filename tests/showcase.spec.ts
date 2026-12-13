import { test, expect, type Page } from "@playwright/test";
import { routes, publicPages } from "../src/catalog";
const errors: string[] = [];
test.beforeEach(({ page }) => {
  errors.length = 0;
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
});
test.afterEach(() => expect(errors).toEqual([]));
const click = (p: Page, text: string) =>
  p.getByText(text, { exact: true }).first().click();
async function signIn(p: Page) {
  await p.goto("/#/dashboard");
  await click(p, "Masuk demo");
  await expect(p.getByText("Halo, Ayu")).toBeVisible();
}
test("session, local tracker CRUD, persistence, calculator and reset", async ({
  page: p,
}) => {
  await signIn(p);
  await p.goto("/#/tracker");
  await p.getByLabel("Nama sampah").fill("Botol");
  await p.getByLabel("Berat (kg)").fill("1.25");
  await p.locator("input[type=file]").setInputFiles("public/park.webp");
  await expect(p.getByAltText("Pratinjau")).toBeVisible();
  await click(p, "Simpan catatan");
  await p.reload();
  await expect(p.getByText("Botol · 1.25 kg")).toBeVisible();
  await p.getByTitle("Ubah").click();
  await p.getByLabel("Berat (kg)").fill("2");
  await click(p, "Simpan catatan");
  await expect(p.getByText("Botol · 2 kg")).toBeVisible();
  await p.getByLabel("Cari catatan").fill("Kaca");
  await expect(p.getByText("0 catatan")).toBeVisible();
  await p.getByLabel("Cari catatan").clear();
  p.on("dialog", (d) => d.accept());
  await p.getByTitle("Hapus", { exact: true }).click();
  await expect(p.getByText("0 catatan")).toBeVisible();
  await p.goto("/#/calculator");
  await p.getByLabel("Organik (kg)", { exact: true }).fill("1.35");
  await p.getByLabel("Kertas (kg)").fill("0.45");
  await expect(p.getByText("Total 1.8 kg")).toBeVisible();
  await p.goto("/#/profile");
  await click(p, "Keluar");
  await p.goto("/#/profile");
  await click(p, "Daftar profil demo");
  await p.getByLabel("Nama samaran").fill("Mawar");
  await click(p, "Daftar & masuk");
  await expect(p.getByText("Halo, Mawar")).toBeVisible();
  await click(p, "Reset Demo Data");
  await p.goto("/#/profile");
  await expect(p.locator("option")).toHaveCount(1);
});
test("quiz, reports, community, search and saved articles", async ({
  page: p,
}) => {
  await signIn(p);
  for (let round = 0; round < 2; round++) {
    await p.goto("/#/quiz");
    for (const [i, n] of [0, 1, 2, 0, 1].entries()) {
      await p.locator(".answer").nth(n).click();
      await click(p, i === 4 ? "Lihat hasil" : "Selanjutnya");
    }
    await expect(p.getByText("Nilai 100 / 100")).toBeVisible();
    if (!round) await click(p, "Ulangi kuis");
  }
  await p.goto("/#/challenge");
  await click(p, "Pilih");
  await p.locator("textarea").fill("Selesai pagi ini");
  await click(p, "Laporkan selesai");
  await expect(p.getByText("Selesai pagi ini")).toBeVisible();
  await p.goto("/#/points");
  await expect(p.getByText("125 poin", { exact: true })).toBeVisible();
  await p.goto("/#/community");
  await p.locator("textarea").fill("Kerja bakti");
  await click(p, "Kirim postingan");
  await click(p, "0 Suka");
  await click(p, "1 Suka");
  await p.getByPlaceholder("Tulis komentar…").first().fill("Besok");
  await click(p, "Kirim");
  await p.reload();
  await expect(p.getByText(/Besok/)).toBeVisible();
  await p.goto("/#/articles");
  await p.locator(".article").first().click();
  await click(p, "Simpan artikel");
  await p.goto("/#/saved");
  await p.locator(".article").first().click();
  await click(p, "Hapus simpanan");
  await expect(p.locator(".article")).toHaveCount(0);
  await p.goto("/#/search");
  await p.getByLabel("Cari sampah").fill("baterai");
  await expect(p.getByText("B3 rumah tangga")).toBeVisible();
});
test("3D scene, landmark actions, controls and map", async ({ page: p }) => {
  await p.goto("/");
  await expect(p.locator(".world canvas")).toBeVisible();
  await p.getByTitle("Layar penuh", { exact: true }).click();
  await p.getByTitle("Perbesar").click();
  await p.getByTitle("Perkecil").click();
  await p.getByTitle("Atur ulang kamera").click();
  await p.getByTitle("Mode hemat grafis").click();
  await p.keyboard.press("Escape");
  await p.getByLabel("Cari lokasi").fill("edukasi");
  await p.getByLabel("Cari lokasi").press("Enter");
  await expect(p.locator(".place h2")).toHaveText("Pusat Edukasi");
  await p.getByLabel("Tutup lokasi").click();
  await p.locator('.marker[aria-label="Bank Sampah"]').click();
  await p.locator(".place a").click();
  await expect(p.locator(".maplibregl-canvas")).toBeVisible();
  await click(p, "Lihat 3D");
  await p.getByLabel("Material").selectOption({ label: "B3 rumah tangga" });
  await expect(p.locator(".map-pin")).toHaveCount(1);
  await p.locator(".map-pin").click();
  await expect(p.locator(".detail h3")).toHaveText("Bank Sampah Pelita");
  await p.getByLabel("Tutup detail").click();
  await click(p, "Lihat 2D");
  await p.getByLabel("Nama atau wilayah").fill("Barat");
  await expect(p.getByText("Fasilitas tidak ditemukan.")).toBeVisible();
});
test("all routes fit desktop, tablet and phone", async ({ page: p }) => {
  await signIn(p);
  for (const route of routes) {
    await p.goto("/#/" + route);
    await expect(p.locator("main h1")).toBeVisible();
    if (!publicPages.includes(route))
      await expect(p.locator("main h1")).not.toHaveText("Masuk ke EcoCity");
    await expect(p.getByText("Membuka halaman…")).toHaveCount(0);
    for (const width of [
      1920, 1440, 1280, 1024, 851, 850, 768, 390, 360, 320,
    ]) {
      await p.setViewportSize({ width, height: 844 });
      expect(
        await p.evaluate(() =>
          Math.max(
            document.documentElement.scrollWidth,
            document.querySelector(".viewport")!.scrollWidth,
          ),
        ),
        route + " " + width,
      ).toBeLessThanOrEqual(width);
      if (route === "calculator") {
        const unitsFit = await p
          .locator(".counter span")
          .evaluateAll(
            (units) =>
              units.length === 5 &&
              units.every(
                (el) =>
                  el.clientHeight <=
                  Math.ceil(parseFloat(getComputedStyle(el).lineHeight)),
              ),
          );
        expect(unitsFit, "kg " + width).toBe(true);
      }
      const mobile = width <= 850;
      const nav = await p.evaluate(() => {
        const rect = (selector: string) =>
          document.querySelector(selector)!.getBoundingClientRect();
        return {
          dock: rect(".dock").width > 0,
          header: rect("header nav").width > 0,
          overlap: rect(".viewport").bottom > rect(".dock").top,
        };
      });
      expect(nav.dock).toBe(mobile);
      expect(nav.header).toBe(!mobile);
      if (mobile) expect(nav.overlap).toBe(false);
    }
  }
});
test("mobile touch and keyboard navigation", async ({ browser, baseURL }) => {
  const phone = await browser.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  phone.on("pageerror", (e) => errors.push(e.message));
  phone.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await phone.goto("/");
  await phone.locator('.marker[aria-label="Bank Sampah"]').tap();
  await expect(phone.locator(".place h2")).toHaveText("Bank Sampah");
  await phone.locator(".place a").tap();
  await phone.locator(".list button").first().tap();
  await expect(phone.locator(".detail")).toBeVisible();
  await phone.getByLabel("Tutup detail").tap();
  await phone.getByLabel("Semua fitur").tap();
  await phone.keyboard.press("Escape");
  await expect(phone.getByRole("dialog")).toHaveCount(0);
  await phone.goto("/#/sorting");
  await phone.getByRole("button", { name: "Organik", exact: true }).tap();
  await expect(phone.getByText("Tepat! Organik")).toBeVisible();
  await phone.close();
});
test("fallback list without WebGL", async ({ page: p }) => {
  await p.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (kind: string) {
        return kind.startsWith("webgl")
          ? null
          : original.call(this, kind as "2d");
      },
    });
  });
  await p.goto("/");
  await p
    .locator(".locations button")
    .filter({ hasText: "Bank Sampah" })
    .click();
  await expect(p.locator(".place a")).toBeVisible();
  await p.locator(".place a").click();
  await p.locator(".list button").first().click();
  await expect(p.locator(".detail h3")).toHaveText("Bank Sampah Lestari");
});

test("practice supports drag, retry, keyboard, reference and completion", async ({
  page: p,
}) => {
  await p.goto("/#/sorting");
  await click(p, "Buka panduan");
  await expect(p.locator(".reference section")).toHaveCount(5);
  await click(p, "Kembali ke latihan");
  const bins = p.locator(".bins button");
  await bins.nth(2).click();
  await expect(p.getByText("Coba tempat lain")).toBeVisible();
  await p.locator(".object").dragTo(bins.first());
  await expect(p.getByText("Tepat! Organik")).toBeVisible();
  await click(p, "Lanjut");
  for (const i of [2, 4, 1, 3]) {
    await bins.nth(i).press("Enter");
    await click(p, i === 3 ? "Selesai" : "Lanjut");
  }
  await expect(p.getByText("Semua benda terpilah!")).toBeVisible();
  await click(p, "Latihan lagi");
  await expect(p.getByText("Kulit pisang", { exact: true })).toBeVisible();
  await p.goto("/#/learn");
  for (const [i, title] of ["Reduce", "Reuse", "Recycle"].entries()) {
    await p.locator(".options button").filter({ hasText: title }).click();
    if (i < 2) await click(p, "Lanjut");
  }
  await expect(p.getByText("3 dari 3 dipahami")).toBeVisible();
});
test("decimal composition, controls, reset and a personal ranking", async ({
  page: p,
}) => {
  await signIn(p);
  await p.goto("/#/calculator");
  await p.getByLabel("Organik (kg)", { exact: true }).fill("0,125");
  await p.getByLabel("Kertas (kg)", { exact: true }).fill("0.375");
  await expect(p.getByText("Total 0.5 kg")).toBeVisible();
  await expect(p.getByText("75%")).toBeVisible();
  await p.getByLabel("Tambah Kertas").click();
  await expect(p.getByText("Total 0.6 kg")).toBeVisible();
  await p.getByLabel("Kurangi Kertas").click();
  await click(p, "Kosongkan");
  await expect(p.getByText("Total 0 kg")).toBeVisible();
  await p.goto("/#/challenge");
  for (let i = 0; i < 2; i++) {
    await click(p, "Pilih");
    await p.locator("textarea").fill("Aksi di rumah");
    await click(p, "Laporkan selesai");
  }
  await p.goto("/#/leaderboard");
  await expect(p.locator(".rank2")).toContainText("Ayu");
  await expect(p.locator(".mine")).toContainText("50 poin");
  await p.goto("/#/points");
  await expect(p.locator(".unlocked")).toHaveCount(1);
});
