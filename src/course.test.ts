import { it, expect, beforeEach, vi } from "vitest";
import { course, level } from "./course";
import {
  useDemo,
  initial,
  total,
  finishLesson,
  stage,
  complete,
  streak,
  milestones,
  reset,
  login,
} from "./state";
beforeEach(() => {
  vi.stubGlobal("localStorage", { setItem: vi.fn() });
  reset();
  login("Ayu");
});
const profile = () => useDemo.getState().profiles.Ayu;
it("keeps lessons sequential and unique, across retries and profiles", () => {
  expect(finishLesson(2, 2)).toBe(false);
  expect(finishLesson(0, 0)).toBe(false);
  expect(stage(profile())).toBe(0);
  expect(finishLesson(0, 1)).toBe(true);
  expect(finishLesson(0, 1)).toBe(false);
  expect(total(profile())).toBe(10);
  expect(stage(profile())).toBe(1);
  expect(complete(0, "Isi ulang", "")).toBe(true);
  expect(stage(profile())).toBe(2);
  for (let i = 1; i < course.length; i++)
    expect(finishLesson(i, course[i].right)).toBe(true);
  expect(stage(profile())).toBe(3);
  expect(complete(1, "Tas kain", "")).toBe(true);
  expect(stage(profile())).toBe(4);
  expect(milestones(profile()).every((m) => m.earned)).toBe(true);
  expect(total(profile())).toBe(210);
  expect(level(total(profile()))).toBe(5);
  login("Bima");
  expect(stage(useDemo.getState().profiles.Bima)).toBe(0);
  reset();
  expect(total(profile())).toBe(0);
});
it("counts calendar days across midnight and does not take away earned XP after a break", () => {
  const d = initial();
  d.lessons = [30, 30, 31].map((n) => ({
    at: new Date(2025, 11, n).getTime(),
    date: "demo",
  }));
  d.scores = [{ date: "demo", score: 60, at: new Date(2026, 0, 1).getTime() }];
  expect(streak(d, new Date(2026, 0, 2))).toBe(3);
  expect(streak(d, new Date(2026, 0, 3))).toBe(0);
  expect(total(d)).toBe(100);
});
it("does not award a lesson when persistence fails", () => {
  vi.stubGlobal("alert", vi.fn());
  vi.stubGlobal("localStorage", {
    setItem: () => {
      throw Error("full");
    },
  });
  expect(finishLesson(0, 1)).toBe(false);
  expect(total(profile())).toBe(0);
});
