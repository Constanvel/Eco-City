// X/Z in district units. Each precinct is a closed, one-way pedestrian
// circuit with two destinations. No path crosses an active motor lane.
type Point = readonly [number, number];
export type Role =
  "collector" | "student" | "sorter" | "gardener" | "neighbour" | "walker";
interface Edge {
  x: number;
  z: number;
  dx: number;
  dz: number;
  start: number;
  length: number;
  heading: number;
}
export interface Path {
  role: Role;
  height: number;
  full: number;
  low: number;
  edges: Edge[];
  length: number;
  speed: number;
  rest: number;
}

function circuit(
  role: Role,
  height: number,
  full: number,
  low: number,
  speed: number,
  points: Point[],
): Path {
  const edges: Edge[] = [];
  let length = 0;
  points.forEach(([x, z], i) => {
    const [ex, ez] = points[(i + 1) % points.length];
    const dx = ex - x,
      dz = ez - z;
    const span = Math.hypot(dx, dz);
    edges.push({
      x,
      z,
      dx,
      dz,
      start: length,
      length: span,
      heading: Math.atan2(dx, dz),
    });
    length += span;
  });
  return {
    role,
    height,
    full,
    low,
    speed,
    edges,
    length,
    rest: role === "gardener" ? 3 : 2.1,
  };
}

export const bankWalk = { west: -7.36, east: 6.42, north: 2.35, south: 12.67 };
export const schoolWalk = { west: -22, east: 0, north: 30.96, south: 33.82 };
export const gardenWalk = { x: 0, north: -14.7, south: -3.3 };
export const sortingWalk = { west: 34.5, east: 43.7, z: -2.98 };
export const square = { x: 20, z: 8, radius: 5.14 };
export const park = { x: 20, z: -26, radius: 3.48 };
export const paving = 0.224;
export const width = 1.14;

function ring({ x, z, radius }: { x: number; z: number; radius: number }) {
  return Array.from({ length: 40 }, (_, i): Point => [
    x + radius * Math.sin((i * Math.PI) / 20),
    z + radius * Math.cos((i * Math.PI) / 20),
  ]);
}
const b = bankWalk,
  s = schoolWalk,
  g = gardenWalk,
  w = sortingWalk;
const lane = 0.295;
// Turning bays and lane offsets keep both directions separate on narrow paths.
// Stops are the first and middle nodes, even when the two lanes differ in length.
export const paths = [
  circuit("collector", paving, 6, 2, 1.03, [
    [(b.west + b.east) / 2, b.south],
    [b.east, b.south],
    [b.east, b.north],
    [(b.west + b.east) / 2, b.north],
    [b.west, b.north],
    [b.west, b.south],
  ]),
  circuit("student", paving, 7, 2, 1.17, [
    [s.west, s.north],
    [s.west + lane, s.north + lane],
    [s.west + lane, s.south - lane],
    [s.east - lane, s.south - lane],
    [s.east - lane, s.north + lane],
    [s.east, s.north],
    [s.east + lane, s.north + lane],
    [s.east + lane, s.south + lane],
    [s.west - lane, s.south + lane],
    [s.west - lane, s.north + lane],
  ]),
  circuit("gardener", 0.32, 3, 1, 0.76, [
    [g.x, g.north],
    [lane, g.north + lane],
    [lane, g.south - lane],
    [g.x, g.south],
    [-lane, g.south - lane],
    [-lane, g.north + lane],
  ]),
  circuit("sorter", paving, 3, 1, 0.92, [
    [w.west, w.z],
    [w.west + lane, w.z - lane],
    [w.east - lane, w.z - lane],
    [w.east, w.z],
    [w.east - lane, w.z + lane],
    [w.west + lane, w.z + lane],
  ]),
  circuit("neighbour", paving, 4, 2, 0.97, ring(square)),
  circuit("walker", 0.38, 4, 1, 0.8, ring(park)),
];
