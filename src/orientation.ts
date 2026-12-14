import { useLayoutEffect, useCallback, useEffect, useState } from "react";

type Journey =
  | { phase: "intro"; step: number }
  | { phase: "tour"; step: number }
  | { phase: "skipped" | "completed" };
export type Advance = (next: Journey) => void;
const key = "ecocity-onboarding-v1";
const skipped: Journey = { phase: "skipped" };

function read(): Journey {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null)
      return localStorage.getItem("ecocity-showcase-v1")
        ? skipped
        : { phase: "intro", step: 1 };
    const { phase, step } = JSON.parse(raw);
    if (phase === "completed") return { phase };
    if (
      (phase === "intro" || phase === "tour") &&
      Number.isInteger(step) &&
      step >= 1 &&
      step <= (phase === "intro" ? 4 : 5)
    )
      return { phase, step };
  } catch {
    // Invalid data or storage disabled. Manual replay still works in memory.
  }
  return skipped;
}

// Only an initial visit to the plain home route can start or resume a guide.
// Following a link leaves the tour, without intercepting router history.
export function useOrientation(home: boolean) {
  const [journey, set] = useState<Journey>(() => (home ? read() : skipped));
  const [restore, focus] = useState(false);
  const advance = useCallback((next: Journey) => {
    set(next);
    focus(next.phase === "completed" || next.phase === "skipped");
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* Session only */
    }
  }, []);
  useLayoutEffect(() => {
    if (!home && (journey.phase === "tour" || journey.phase === "intro"))
      advance(skipped);
  }, [home, journey.phase, advance]);
  useEffect(() => {
    if (restore) {
      const target = document.querySelector<HTMLElement>(
        home ? ".guide-help" : "main h1",
      );
      target?.focus();
      focus(false);
    }
  }, [restore, home]);
  return { journey: home ? journey : skipped, advance };
}
