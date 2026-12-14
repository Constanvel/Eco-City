import { test, expect } from "@playwright/test";
import { course } from "../src/course";
const errors: string[] = [];
test.beforeEach(({ page }) => {
  errors.length = 0;
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
});
test.afterEach(() => expect(errors).toEqual([]));
test("Explore → Learn → Act → Share, then revisit the city, dashboard and ranking", async ({
  page: p,
}) => {
  await p.goto("/#/dashboard");
  await p.getByText("Masuk demo", { exact: true }).click();
  await p.locator("header .brand").click();
  await p.locator(".world canvas").waitFor();
  await p.getByLabel("Cari lokasi").fill("Edukasi");
  await p.getByLabel("Cari lokasi").press("Enter");
  await p.locator(".place a").click();
  await expect(p.locator(".locked")).toHaveCount(2);
  await p.locator(".stop.now").press("Enter");
  const modal = p.getByRole("dialog");
  await modal.locator(".answer").first().click();
  await expect(modal).toContainText("Coba lagi");
  await modal.locator(".answer").nth(1).click();
  await expect(modal).toContainText("+10 XP");
  await p.keyboard.press("Escape");
  await p.reload();
  await expect(p.locator(".passed")).toHaveCount(1);
  await p.locator(".passed").click();
  await modal.locator(".answer").nth(1).click();
  await expect(modal.locator(".earned")).toHaveCount(0);
  await modal.getByText("Lihat kebun 3D").click();
  await expect(p.locator(".world")).toHaveAttribute("data-stage", "1");
  await p.locator(".place a").click();
  await p.getByText("Pilih", { exact: true }).first().click();
  await p.locator("textarea").fill("Isi ulang sebelum berangkat");
  await p.getByText("Laporkan selesai").click();
  await p.getByText("Bagikan cerita").click();
  await expect(p.locator("textarea")).toHaveValue(/Isi ulang/);
  await expect(p.locator("article")).toHaveCount(2);
  await p.getByText("Kirim postingan").click();
  await expect(p.locator("article")).toHaveCount(3);
  await p.goto("/#/dashboard");
  await expect(p.locator(".xp-meter")).toContainText("35 XP");
  await p.locator(".garden-link").click();
  await expect(p.locator(".world")).toHaveAttribute("data-stage", "2");
  await expect(p.locator(".place")).toContainText("Rumah kaca");
  await p.goto("/#/leaderboard");
  await expect(p.locator(".mine")).toContainText("35 poin");
});
test.describe("phone", () => {
  test.use({
    viewport: { width: 360, height: 740 },
    hasTouch: true,
    isMobile: true,
  });
  test("guest practice, session and all four worlds on touch", async ({
    page: p,
  }) => {
    await p.goto("/#/learn");
    await p.locator(".stop.now").tap();
    await p.locator(".exercise .answer").nth(1).click();
    await expect(p.locator(".exercise")).toContainText("Latihan tamu");
    await p.locator(".exercise a").click();
    await p.getByText("Masuk demo", { exact: true }).click();
    await p.locator(".stop.now").click();
    for (const [i, q] of course.entries()) {
      const box = p.locator(".exercise");
      await expect(box).toContainText(q.question);
      await box.locator(".answer").nth(q.right).click();
      await expect(box.locator(".earned")).toContainText(
        (i + 1) % 3 === 0 ? "Lencana" : "+10 XP",
      );
      expect(
        await p.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(360);
      if (i + 1 < course.length)
        await box.getByText("Pelajaran berikutnya").click();
    }
    await p.keyboard.press("Escape");
    await p.reload();
    await expect(p.locator(".passport")).toContainText("160 XP");
    await expect(p.locator(".atlas-index svg")).toHaveCount(4);
  });
});
test("preserve v1 profiles and connect tracker, calculator and material filters", async ({
  page: p,
}) => {
  await p.goto("/#/dashboard");
  await p.getByText("Masuk demo", { exact: true }).click();
  await p.getByText("Halo, Ayu").waitFor();
  await p.evaluate(() => {
    const key = "ecocity-showcase-v1",
      state = JSON.parse(localStorage.getItem(key)!),
      profile = state.profiles.Ayu;
    delete profile.lessons;
    profile.records = [
      {
        id: "1",
        category: "Kertas",
        weight: 1.75,
        name: "Kardus",
        date: "2026-01-01",
        note: "",
        photo: "",
      },
    ];
    profile.scores = [{ score: 80, date: "demo" }];
    localStorage.setItem(key, JSON.stringify(state));
  });
  await p.reload();
  await expect(p.locator(".xp-meter")).toContainText("80 XP");
  await p.goto("/#/tracker");
  await p.getByText("Lihat komposisi", { exact: false }).click();
  await expect(p.getByText("Total 1.75 kg")).toBeVisible();
  await p.getByText("Kosongkan").click();
  await p.getByText("Salinan semua catatan", { exact: false }).click();
  await expect(p.getByText("Kardus · 1.75 kg")).toBeVisible();
  await p.goto("/#/categories");
  await p.getByText("Peta · Organik").click();
  await expect(p.locator(".bank-card")).toHaveCount(3);
});
