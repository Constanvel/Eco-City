import { expect, it, vi, beforeEach } from "vitest";
import {
  complete,
  initial,
  login,
  reset,
  sum,
  total,
  update,
  useDemo,
} from "./state";
import { quizScore } from "./Activity";
beforeEach(() => {
  vi.stubGlobal("localStorage", { setItem: vi.fn() });
  reset();
  login("Ayu");
});
it("awards only improvements and one report per challenge", () => {
  const d = initial();
  d.scores = [40, 40, 20, 80].map((score) => ({ score, date: "demo" }));
  expect(total(d)).toBe(80);
  expect(complete(0, "A", "")).toBe(true);
  expect(complete(0, "B", "")).toBe(false);
  expect(total(useDemo.getState().profiles.Ayu)).toBe(25);
});
it("isolates profiles and resets all simulated activity", () => {
  update({ saved: [1] });
  login("Mawar");
  expect(useDemo.getState().profiles.Mawar.saved).toEqual([]);
  expect(useDemo.getState().profiles.Ayu.saved).toEqual([1]);
  reset();
  expect(useDemo.getState()).toEqual({
    active: "",
    profiles: { Ayu: initial() },
  });
});
it("scores answers and sums fractional kilograms", () => {
  expect(quizScore([0, 1, 2, 0, 1])).toBe(100);
  expect(quizScore([0, 0, 0, 0, 0])).toBe(40);
  expect(sum([{ weight: 0.1 }, { weight: 0.2 }])).toBe(0.3);
});
