import { paths, type Path } from "./footpaths";

export interface Resident {
  id: number;
  path: Path;
  offset: number;
  x: number;
  y: number;
  z: number;
  heading: number;
  speed: number;
  stride: number;
  activity: number;
  state: "walking" | "idle" | "working";
  destination: 0 | 1;
}
export const ramp = 0.42;
const travel = (distance: number, path: Path) => distance / path.speed + ramp;
const cycle = (path: Path) => path.length / path.speed + 2 * (ramp + path.rest);
const blend = (a: number, b: number, t: number) =>
  a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

// Analytic trapezoidal speed profile. Staggered slots never overtake. The
// integral of velocity drives both path position and leg phase.
export function sample(who: Resident, clock: number) {
  const p = who.path,
    edges = p.edges,
    mid = edges[edges.length / 2].start;
  const loop = cycle(p),
    elapsed = clock + who.offset,
    t = elapsed % loop;
  const split = travel(mid, p) + p.rest,
    first = t < split;
  const local = first ? t : t - split;
  const distance = first ? mid : p.length - mid,
    duration = travel(distance, p);
  const remaining = duration - local;
  const active = remaining <= 0;
  const speed = Math.max(0, Math.min(local / ramp, 1, remaining / ramp));
  const progress = active
    ? distance
    : local < ramp
      ? (p.speed * local * local) / (2 * ramp)
      : remaining < ramp
        ? distance - (p.speed * remaining * remaining) / (2 * ramp)
        : (local - ramp / 2) * p.speed;
  const d = (first ? 0 : mid) + progress;
  let i = 0;
  while (i + 1 < edges.length && edges[i + 1].start <= d) i++;
  const e = edges[i],
    f = (d - e.start) / e.length;
  who.x = e.x + e.dx * f;
  who.z = e.z + e.dz * f;
  const next = edges[(i + 1) % edges.length],
    prev = edges[(i + edges.length - 1) % edges.length];
  const turn = Math.min(0.36, e.length / 2);
  let heading = e.heading;
  if (d - e.start < turn)
    heading = blend(
      prev.heading,
      e.heading,
      0.5 + 0.5 * smooth((d - e.start) / turn),
    );
  if (e.start + e.length - d < turn)
    heading = blend(
      e.heading,
      next.heading,
      0.5 * smooth(1 - (e.start + e.length - d) / turn),
    );
  // Face the activity during the pause, then turn back toward the next edge.
  const weight = active
    ? smooth(Math.min(1, -remaining / 0.48, (p.rest + remaining) / 0.48))
    : 0;
  let face = first ? 0 : Math.PI;
  if (p.role === "student" || p.role === "sorter") face = Math.PI;
  if (p.role === "gardener") face = first ? Math.PI / 2 : -Math.PI / 2;
  who.heading = blend(heading, face, weight);
  who.destination = first ? 1 : 0;
  who.speed = speed;
  who.activity = weight;
  who.stride =
    ((Math.floor(elapsed / loop) * p.length + d) * Math.PI) / 0.39 + who.id;
  who.state = !active
    ? "walking"
    : p.role === "walker" || p.role === "student"
      ? "idle"
      : "working";
}
export function residents(light: boolean) {
  const people: Resident[] = [];
  paths.forEach((path, index) => {
    const count = light ? path.low : path.full;
    for (let i = 0; i < count; i++) {
      const id = index * 10 + i;
      const who: Resident = {
        id,
        path,
        offset: (cycle(path) * i) / count + index * 0.41 + 0.4,
        x: 0,
        y: path.height,
        z: 0,
        heading: 0,
        speed: 0,
        stride: 0,
        activity: 0,
        state: "walking",
        destination: 1,
      };
      sample(who, 0);
      people.push(who);
    }
  });
  return people;
}
