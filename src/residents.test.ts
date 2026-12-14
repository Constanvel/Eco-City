import { describe, expect, it } from "vitest";
import { paths, park, square } from "./footpaths";
import { residents, sample } from "./residents";

describe("pedestrian circuits", () => {
  it("connects every waypoint, including each return lane", () => {
    for (const path of paths) {
      const { edges } = path;
      expect(edges.length % 2).toBe(0);
      edges.forEach((edge, i) => {
        const next = edges[(i + 1) % edges.length];
        expect(edge.length).toBeGreaterThan(0);
        expect(edge.x + edge.dx).toBeCloseTo(next.x);
        expect(edge.z + edge.dz).toBeCloseTo(next.z);
      });
    }
  });
  it("retains every district at low density", () => {
    expect(residents(false)).toHaveLength(27);
    expect(residents(true)).toHaveLength(9);
    expect(new Set(residents(true).map((r) => r.path)).size).toBe(paths.length);
  });
  it("is deterministic across rates and visits both stops", () => {
    const people = residents(false);
    for (const person of people) {
      const other = { ...person },
        states = new Set<number>();
      for (let frame = 1; frame <= 90 * 30; frame++) {
        sample(person, frame / 30);
        if (person.state !== "walking") states.add(person.destination);
      }
      sample(other, 90);
      expect(person).toEqual(other);
      expect(states.size).toBe(2);
    }
  });
  it("keeps spacing, walking speed and safe clearance through a complete cycle", () => {
    const people = residents(false);
    let minimum = Infinity,
      maxStep = 0,
      clearance = Infinity;
    for (let tick = 0; tick <= 75 * 20; tick++) {
      for (let i = 0; i < people.length; i++) {
        const r = people[i],
          px = r.x,
          pz = r.z;
        sample(r, tick / 20);
        const { x, z } = r;
        maxStep = Math.max(maxStep, Math.hypot(x - px, z - pz) / r.path.speed);
        for (let j = 0; j < i; j++)
          if (people[j].path === r.path)
            minimum = Math.min(
              minimum,
              Math.hypot(x - people[j].x, z - people[j].z),
            );
        // Canal, active traffic lanes, walls, planting beds, pool and round hall.
        clearance = Math.min(
          clearance,
          Math.abs(z - 18) - 4.22,
          ...[-36, -18, 0].map((l) => Math.abs(z - l) - 1.55),
          Math.hypot(x - park.x, z - park.z) - 2.9,
          Math.hypot(x - square.x, z - square.z) - 4.5,
          Math.max(Math.abs(x + 1) - 5.5, Math.abs(z - 8) - 4),
        );
        if (r.path.role === "gardener")
          clearance = Math.min(clearance, 1.225 - Math.abs(x));
        if (r.path.role === "student")
          clearance = Math.min(
            clearance,
            z - 30.1,
            Math.hypot(x + 17, z - 29) - 2.5,
          );
        if (r.path.role === "sorter")
          clearance = Math.min(clearance, z + 3.675);
      }
    }
    expect(maxStep).toBeLessThan(0.051);
    expect(minimum).toBeGreaterThan(0.49);
    expect(clearance).toBeGreaterThan(0.32);
  });
});
