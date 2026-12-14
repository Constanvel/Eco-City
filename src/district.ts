import * as T from "three";
import { citizens } from "./citizens";
import {
  bankWalk,
  schoolWalk,
  sortingWalk,
  square,
  paving,
  width,
  park,
} from "./footpaths";

// World coordinates use the same grid for navigation, labels and architecture.
export const sites = [
  [-20, 27, 6],
  [0, 9, 6],
  [20, -26, 3],
  [0, 27, 4],
  [20, 9, 5],
  [34, -5, 5],
  [0, -9, 5],
];
export function district(light = false, growth = 0) {
  let seed = 7946;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (colors: string[]) => colors[Math.floor(rand() * colors.length)];
  const city = new T.Group();
  const white = "#fff9e9",
    glass = "#488094",
    grass = "#8bc74e",
    asphalt = "#617178",
    walk = "#ede4ce",
    wood = "#c17c47";
  const cube = new T.BoxGeometry();
  const round = new T.CylinderGeometry(1, 1, 1, 32);
  const foliage = new T.IcosahedronGeometry(1, 1);
  // Reuse the same instance transforms at both levels of detail.
  const sparse = new T.IcosahedronGeometry(1, 0);
  sparse.setAttribute("normal", sparse.getAttribute("position").clone());
  const crowns: T.InstancedMesh[] = [];
  const layers: { mesh: T.InstancedMesh; full: number; compact: number }[] = [];
  const batches = new Map<
    T.BufferGeometry,
    { matrix: T.Matrix4; color: T.Color }[]
  >();
  const dummy = new T.Object3D();
  function put(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
    geo: T.BufferGeometry = cube,
    angle = 0,
  ) {
    dummy.position.set(x, y + h / 2, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(0, angle, 0);
    dummy.updateMatrix();
    if (!batches.has(geo)) batches.set(geo, []);
    batches
      .get(geo)!
      .push({ matrix: dummy.matrix.clone(), color: new T.Color(c) });
  }
  function disk(
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    c: string,
  ) {
    put(x, y, z, r, h, r, c, round);
  }
  const shadeSpots: number[][] = [];
  function tree(x: number, z: number, s = 1, y = 0.14) {
    shadeSpots.push([x, y + 0.065, z, 3.65 * s, 3.65 * s]);
    const tone = pick([
      "#448944",
      "#559437",
      "#7caf32",
      "#338251",
      "#81b838",
      "#659e29",
    ]);
    put(x, y, z, 0.19 * s, 1.85 * s, 0.19 * s, "#755633");
    for (let j = 0; j < 5; j++) {
      const a = (j * Math.PI) / 2,
        r = (j === 4 ? 0.86 : 0.6 + rand() * 0.25) * s;
      put(
        x + (j === 4 ? 0 : Math.cos(a) * 0.52 * s),
        y + (j === 4 ? 1.78 : 1.1 + rand() * 0.38) * s,
        z + (j === 4 ? 0 : Math.sin(a) * 0.52 * s),
        r,
        r * (1 + rand() * 0.5),
        r,
        j === 4 && rand() < 0.4 ? "#98c838" : tone,
        foliage,
        a,
      );
    }
  }
  function garden(x: number, z: number, w: number, d: number, y: number) {
    put(x, y, z, w, 0.22, d, grass);
    for (let i = 0; i < Math.min(12, (w * d) / 2); i++)
      tree(
        x + (rand() - 0.5) * (w - 1),
        z + (rand() - 0.5) * (d - 1),
        0.25 + rand() * 0.33,
        y + 0.2,
      );
  }
  function solar(x: number, z: number, y: number) {
    for (let i = -1; i <= 1; i++)
      for (let j = 0; j < 2; j++)
        put(x + i * 1.16, y, z + j * 0.86, 1.09, 0.12, 0.8, "#2c5577");
  }
  function block(
    x: number,
    z: number,
    w: number,
    d: number,
    n: number,
    y = 0,
    accent = white,
    curved = false,
    roof: "standard" | "terrace" | "solar" = "standard",
  ) {
    shadeSpots.push([x, y + 0.21, z, w * 1.7, d * 1.7]);
    const panel = pick([glass, "#69949b", "#6a9daf", "#577888", "#638e97"]);
    // Each storey ends at its slab. Mullions terminate inside the top
    // slab so their caps cannot break through the roof at grazing angles.
    const floor = 1.32;
    for (let i = 0; i < n; i++) {
      const level = y + i * floor;
      if (curved) {
        disk(x, level, z, w / 2 - 0.37, 1.03, panel);
        disk(x, level + 1.03, z, w / 2, floor - 1.03, i === 0 ? accent : white);
      } else {
        put(x, level, z, w - 0.4, 1, d - 0.4, panel);
        put(x, level + 1, z, w, floor - 1, d, i % 3 === 0 ? accent : white);
      }
    }
    const top = y + n * floor;
    const frameHeight = n * floor - 0.14;
    if (curved) {
      for (let k = 0; k < 24; k++) {
        const a = (k * Math.PI) / 12;
        put(
          x + Math.sin(a) * (w / 2 - 0.28),
          y,
          z + Math.cos(a) * (w / 2 - 0.28),
          0.12,
          frameHeight,
          0.18,
          k % 3 === 0 ? wood : white,
          cube,
          a,
        );
      }
      disk(x, top, z, w / 2 - 0.38, 0.14, grass);
      return top;
    }
    for (const side of [-1, 1]) {
      for (let k = 0; k < Math.floor(w); k++)
        put(
          x - w / 2 + 0.5 + k,
          y,
          z + side * (d / 2 - 0.18),
          0.13,
          frameHeight,
          0.16,
          k % 4 === 0 ? accent : white,
        );
      for (let k = 0; k < Math.floor(d); k++)
        put(
          x + side * (w / 2 - 0.18),
          y,
          z - d / 2 + 0.5 + k,
          0.15,
          frameHeight,
          0.14,
          k % 3 ? white : accent,
        );
    }
    put(x, top, z, w - 0.52, 0.12, d - 0.52, "#d2d7ce");
    const deck = top + 0.12;
    // Stacked wings and custom arrays own their entire deck. In particular
    // the old lower service room coincided with the bank glazing at z=9.8.
    if (roof === "standard") {
      if (rand() < 0.65) garden(x, z - d * 0.25, w - 0.8, d * 0.34, deck);
      put(x - w * 0.325, deck, z + 0.6, w * 0.19, 0.77, d * 0.3, white);
      if (w >= 6) solar(x + 1, z + 0.5, deck);
    } else if (roof === "solar") {
      for (let k = -1; k <= 1; k++) solar(x + k * 3.55, z - 0.45, deck);
    }
    return top;
  }
  // Paved blocks with cycle strips, zebra crossings and canal bridges.
  put(0, -1, 0, 390, 1, 390, "#a4cb6b");
  for (let i = -5; i <= 5; i++)
    for (let j = -6; j <= 5; j++) {
      const x = i * 20,
        z = j * 18 + 9;
      // Stop both layers at the quay rather than covering half the canal.
      const bank = z === 9 ? -1 : z === 27 ? 1 : 0;
      put(x, 0.001, z + bank * 1.75, 16.8, 0.11, bank ? 11.4 : 14.9, walk);
      put(x, 0.11, z + bank * 1.75, 15.65, 0.07, bank ? 10.15 : 13.65, grass);
      const near = Math.abs(x) < 60 && Math.abs(z) < 52;
      const campus =
        (z === 9 && (x === 0 || x === 20)) ||
        (z === 27 && (x === 0 || x === -20)) ||
        (x === 40 && z === -9) ||
        (x === 0 && z === -9);
      if (near && !campus) {
        for (let k = -2; k <= 2; k++) {
          if (z !== 27) tree(x + k * 3, z - 6.64, 0.58 + rand() * 0.42);
          if (Math.abs(z + k * 2.9 - 18) > 5)
            tree(x + 7.35, z + k * 2.9, 0.55 + rand() * 0.43);
          if (z === 27) tree(x + k * 3, z + 6.5, 0.7 + rand() * 0.46);
        }
      }
      if (
        sites.some(([sx, sz]) => Math.abs(x - sx) < 3 && Math.abs(z - sz) < 3)
      )
        continue;
      if (x === 40 && z === -9) continue;
      if (!near) {
        const h = 2 + rand() ** 3 * 21;
        const facade = pick([white, "#dde8de", "#c1dce1"]);
        if (light && Math.hypot(x, z) > 90) continue;
        put(x, 0, z, 10, h, 9, facade);
        for (let t = 1; t < h; t += 1.4)
          put(x, t, z, 10.1, 0.65, 9.1, "#8eacb8");
        continue;
      }
      if ((z < -10 || x >= 40 || x <= -40) && rand() < 0.79) {
        const height = 3 + Math.floor(rand() * 8);
        block(
          x - 3,
          z - 2,
          6,
          6,
          height + 2,
          0,
          rand() < 0.5 ? white : wood,
          rand() < 0.3,
        );
        block(x + 3.5, z + 1, 5, 7, height, 0, white);
        block(x - 3, z + 4, 6, 4, 2);
      } else {
        for (const a of [-3.7, 3])
          for (const b of [-3.3, 3.3]) {
            if (rand() < 0.24) {
              for (let k = 0; k < 8; k++)
                tree(
                  x + a + rand() * 5 - 2.5,
                  z + b + rand() * 4 - 2,
                  1 + rand() * 0.48,
                );
              continue;
            }
            const h = block(
              x + a,
              z + b,
              4.8,
              4,
              1 + Math.floor(rand() * 3),
              0,
              pick([wood, "#ffba5b", white]),
            );
            if (rand() < 0.64) {
              const roof = pick(["#d5633b", "#dc8757", "#558484"]);
              for (let l = 0; l < 5; l++)
                put(
                  x + a,
                  h + l * 0.18,
                  z + b,
                  5.35 - l * 0.68,
                  0.23,
                  4.6 - l * 0.78,
                  roof,
                );
            }
          }
      }
    }
  for (let k = -5; k <= 5; k++) {
    const x = k * 20 + 10,
      z = k * 18;
    put(x, 0.015, 0, 3.2, 0.04, 220, asphalt);
    if (z !== 18) put(0, 0.01, z, 220, 0.035, 3.1, asphalt);
    for (let l = -36; l <= 36; l++) {
      if (l % 9 !== 0 && Math.abs(l * 2 - 18) > 6)
        put(x, 0.06, l * 2, 0.075, 0.01, 1, "#ffe9ab");
      if (z !== 18 && Math.abs(l % 10) !== 5)
        put(l * 2, 0.06, z, 1, 0.01, 0.075, white);
    }
    for (let j = -3; j <= 3; j++) {
      if (z === 18) continue;
      for (const side of [-1, 1])
        for (let m = -2; m <= 2; m++) {
          if (j !== 1 && !(x === -10 && j === 2 && side === -1))
            put(x + m * 0.5, 0.076, 18 * j + side * 2, 0.25, 0.01, 0.78, white);
          put(
            20 * j + 10 + side * 2,
            0.07,
            z + m * 0.5,
            0.78,
            0.01,
            0.25,
            white,
          );
        }
    }
  }
  put(0, 0.086, 18, 222, 0.045, 8.2, "#28b9c3");
  for (let i = 0; i < 500; i++)
    put(
      rand() * 140 - 70,
      0.134,
      14 + rand() * 8,
      0.12 + rand() * 1.5,
      0.008,
      0.05,
      pick(["#95eeee", "#65d6d9", "#2eacbc"]),
    );
  for (const side of [-1, 1]) {
    put(0, 0.135, 18 + side * 4.1, 222, 0.34, 0.25, walk);
    put(0, 0.12, 18 + side * 5.14, 222, 0.079, 1.85, walk);
  }
  for (let x = -70; x <= 70; x += 20) {
    put(x, 0.14, 18, 4, 0.42, 10.3, white);
    for (const side of [-1, 1])
      for (let i = 1; i <= 5; i++)
        put(
          x,
          0.05,
          18 + side * (5 + i * 0.31),
          3.3,
          0.54 - i * 0.098,
          0.32,
          asphalt,
        );
    put(x, 0.56, 18, 3.3, 0.025, 10.3, asphalt);
    for (const side of [-1, 1]) {
      put(x + side * 1.85, 0.6, 18, 0.16, 0.28, 10.4, white);
      for (let i = -10; i <= 10; i++) {
        const h = 2.45 - i * i * 0.022;
        put(x + side * 1.85, 0.62, 18 + i * 0.45, 0.09, h, 0.09, white);
        put(x + side * 1.85, 0.55 + h, 18 + i * 0.45, 0.24, 0.27, 0.53, white);
      }
    }
  }
  // Riverside promenade, bollards and ferry pontoons.
  for (let x = -58; x <= 58; x += 4) {
    if (Math.abs(x) % 20 === 10) continue;
    for (const side of [-1, 1]) {
      const z = 18 + side * 5.52;
      if (Math.abs(x) > 6 && Math.abs(x - 20) > 7 && Math.abs(x + 20) > 7)
        tree(x, z, 0.69);
      if (side < 0 && Math.abs(x - 20) < 5) continue;
      put(x + 1.45, 0.16, z - side * 0.9, 0.08, 1.6, 0.08, "#466257");
      disk(x + 1.45, 1.76, z - side * 0.9, 0.23, 0.23, "#fff3b5");
      put(x + 0.32, 0.19, z - side, 1.5, 0.22, 0.36, wood);
    }
  }
  for (let i = -4; i <= 4; i++) {
    const x = i * 20 + 3;
    put(x, 0.15, 20, 2.9, 0.19, 1.12, wood);
    put(x + 1, 0.15, 21, 0.65, 0.19, 1.9, wood);
    put(x - 0.5, 0.16, 18.69, 2.3, 0.23, 0.83, white);
    put(x - 0.45, 0.39, 18.69, 1.35, 0.45, 0.71, glass);
    put(x - 0.45, 0.84, 18.69, 1.47, 0.1, 0.83, i % 2 ? "#ff9944" : white);
  }
  // School, terraced bank, fountain gardens, workshop, rotunda and sorting sheds.
  block(-22, 26.6, 8, 7, 4, 0, "#ffad41");
  block(-17, 29, 5, 5, 2, 0, "#ffad41", true);
  block(-1, 8, 11, 8, 2, 0, "#21ad78", false, "terrace");
  block(-2.5, 7, 7, 6, 2, 2.76, "#24a477");
  garden(2.9, 8, 2, 6, 2.76);
  put(0, 1.9, 12.4, 4.6, 0.23, 1.26, "#2f9866");
  for (let k = 0; k < 3; k++)
    put(
      5.15,
      0.18,
      8.4 + k,
      0.74,
      1.15,
      0.8,
      ["#ffad2b", "#348cd2", "#209354"][k],
    );
  for (let i = 0; i < 45; i++) {
    const a = rand() * Math.PI * 2,
      r = 4.97 + rand() * 1.6;
    if (Math.sin(a) < 0.62 || i % 6 === 0)
      tree(
        park.x + Math.cos(a) * r,
        park.z + Math.sin(a) * r,
        0.46 + rand() * 0.49,
      );
  }
  disk(park.x, 0.18, park.z, 4.18, 0.2, walk);
  disk(20, 0.4, -26, 2.9, 0.32, white);
  disk(20, 0.73, -26, 2.7, 0.08, "#47d4d9");
  disk(20, 0.78, -26, 0.37, 1.55, white);
  disk(20, 2.3, -26, 1, 0.2, "#99e5e8");
  block(0, 27, 11, 6, 2, 0, "#ef8531", false, "solar");
  block(20, 8, 9, 9, 3, 0, wood, true);
  block(19, 7, 5.8, 6, 1, 4.1, wood, true);
  tree(19, 7, 1, 5.6);
  for (let i = 0; i < 3; i++)
    block(34.5 + i * 4.6, -8, 4.5, 8, i === 0 ? 3 : 2, 0, "#29b4a0");
  // Paving is built from the same dimensions as the routes. Only the
  // school link crosses a road: a raised crossing on a traffic-free street.
  function path(x: number, z: number, w: number, d: number, color = walk) {
    put(x, 0.08, z, w, paving - 0.08, d, color);
  }
  const { west, east, north, south } = bankWalk;
  for (const z of [north, south])
    path((west + east) / 2, z, east - west + width, width);
  for (const x of [west, east])
    path(x, (north + south) / 2, width, south - north - width);
  const school = schoolWalk;
  path(
    (school.east + school.west) / 2,
    school.south,
    school.east - school.west + width,
    width,
  );
  for (const x of [school.east, school.west]) {
    path(
      x,
      (school.north + school.south - width) / 2,
      width,
      school.south - school.north,
    );
  }
  path(
    (sortingWalk.east + sortingWalk.west) / 2,
    sortingWalk.z,
    sortingWalk.east - sortingWalk.west + width,
    width,
  );
  disk(square.x, 0.08, square.z, square.radius + 0.46, paving - 0.08, walk);
  for (let i = -3; i <= 3; i++)
    put(-10 + i * 0.45, paving, school.south, 0.22, 0.008, width, "#ffee91");
  // Clear entrances leave headroom under the awnings.
  function entrance(x: number, z: number, tone: string) {
    put(x, 0.17, z, 1.65, 1.06, 0.19, "#214e5b");
    put(x, 1.2, z + 0.25, 2.5, 0.12, 0.86, tone);
    for (const sign of [-1, 1])
      put(x + 0.72 * sign, 0.17, z + 0.1, 0.085, 1.05, 0.09, white);
  }
  entrance(-22, 30, "#ffad41");
  entrance(0, 29.93, "#ef8531");
  entrance(-0.46, 11.83, "#24a477");
  entrance(20, 12.22, wood);
  for (let i = 0; i < 3; i++) {
    const color = ["#ffb42e", "#217fce", "#008b65"][i];
    put(34.5 + i * 4.6, 0.17, -3.95, 1.38, 0.72, 0.5, color);
    put(34.5 + i * 4.6, 0.89, -3.95, 1.45, 0.1, 0.55, white);
  }
  for (const [x, z] of [
    [-27, 32],
    [-25, 32],
    [-14, 32],
    [3, 32],
    [5, 31],
    [-4, 31.8],
    [7.43, 5],
    [4, 3.45],
    [13, 9],
    [26.8, 9],
    [15, 3],
    [24, 2.8],
    [46, -3],
    [32.7, -3],
  ])
    tree(x, z, 0.7);
  // The learning garden shares the district's instancing and shadow passes.
  put(0, 0.185, -9, 13, 0.08, 11, "#e9cc95");
  put(0, 0.27, -9, 1.65, 0.05, 13, walk);
  for (const side of [-1, 1]) {
    for (let row = 0; row < 4; row++) {
      const x = side * 3.55,
        z = -12.9 + row * 2.65;
      put(x, 0.25, z, 4.65, 0.34, 2, wood);
      put(x, 0.58, z, 4.4, 0.06, 1.8, "#865237");
      for (let j = 0; j < 5; j++)
        for (const offset of [-0.4, 0.4]) {
          const plant = x + (j - 2) * 0.83;
          put(
            plant,
            0.64,
            z + offset,
            0.41,
            0.52,
            0.35,
            (j + row) % 2 ? "#4ba14e" : "#97cb39",
            foliage,
          );
          if (growth >= 1)
            put(
              plant,
              1,
              z + offset,
              0.26,
              0.36,
              0.26,
              ["#ff7053", "#ffc933", "#f495b7", "#ffeedb"][row],
              foliage,
            );
        }
    }
    for (let n = 0; n < 6; n++) {
      const x = side * 6.7,
        z = -14 + n * 2;
      if (growth >= 3) {
        put(x, 0.22, z, 0.2, 2.4, 0.2, "#8e5439");
        for (let k = 0; k < 4; k++)
          put(
            x + Math.sin(k * 2) * 0.58,
            1.7 + k * 0.25,
            z + Math.cos(k * 2) * 0.54,
            1,
            1.54,
            1,
            k > 1 ? "#ffacc0" : "#e96487",
            foliage,
          );
      } else tree(x, z, 0.56);
    }
  }
  if (growth >= 2) {
    // Ribbed barrel vault with open sides and transparent panes.
    const vault = new T.Mesh(
      new T.CylinderGeometry(4.5, 4.5, 7, 24, 1, true, Math.PI / 2, Math.PI),
      new T.MeshPhongMaterial({
        color: "#88e6df",
        opacity: 0.36,
        transparent: true,
        side: T.DoubleSide,
        depthWrite: false,
      }),
    );
    vault.rotation.x = Math.PI / 2;
    vault.position.set(0, 2, -11);
    city.add(vault);
    for (let j = 0; j <= 5; j++) {
      const z = -14.5 + j * 1.4;
      for (const side of [-1, 1])
        put(side * 4.5, 0.2, z, 0.14, 1.82, 0.15, white);
    }
    for (let k = 0; k <= 12; k++)
      put(
        4.5 * Math.cos((k * Math.PI) / 12),
        1.98 + 4.5 * Math.sin((k * Math.PI) / 12),
        -11,
        0.11,
        0.12,
        7.3,
        white,
      );
    for (let j = 0; j <= 5; j++) {
      const rib = new T.Mesh(
        new T.TorusGeometry(4.53, 0.085, 5, 24, Math.PI),
        new T.MeshLambertMaterial({ color: white }),
      );
      rib.position.set(0, 2, -14.5 + j * 1.4);
      city.add(rib);
    }
  }
  // Vertical gores form a stitched envelope, with a suspended wicker basket.
  const balloons: T.Group[] = [];
  function balloon(x: number, y: number, z: number, s: number, accent: string) {
    const basket = new T.Group();
    const profile = [
      [0.35, 0],
      [0.46, 0.32],
      [1.1, 1.13],
      [1.42, 1.82],
      [1.49, 2.42],
      [1.36, 3],
      [1, 3.45],
      [0.55, 3.71],
      [0, 3.8],
    ].map(([r, h]) => new T.Vector2(r, h));
    const surface = new T.LatheGeometry(profile, 48);
    const envelope = surface.toNonIndexed();
    surface.dispose();
    const colors = [];
    for (let i = 0; i < envelope.attributes.position.count; i++) {
      const sector = Math.floor(i / ((profile.length - 1) * 6));
      const c = new T.Color(Math.floor(sector / 4) % 2 ? accent : "#fff5d9");
      colors.push(c.r, c.g, c.b);
    }
    envelope.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    basket.add(
      new T.Mesh(envelope, new T.MeshLambertMaterial({ vertexColors: true })),
    );
    function part(
      geo: T.BufferGeometry,
      color: string,
      x: number,
      y: number,
      z: number,
    ) {
      const mesh = new T.Mesh(geo, new T.MeshLambertMaterial({ color }));
      mesh.position.set(x, y, z);
      basket.add(mesh);
    }
    part(new T.CylinderGeometry(0.36, 0.3, 0.45, 12), wood, 0, -0.92, 0);
    part(new T.CylinderGeometry(0.39, 0.38, 0.11, 12), "#693f2b", 0, -0.72, 0);
    part(new T.CylinderGeometry(0.39, 0.35, 0.2, 16), accent, 0, 0, 0);
    for (const a of [-0.21, 0.21])
      for (const b of [-0.21, 0.21])
        part(new T.BoxGeometry(0.036, 0.7, 0.036), "#805434", a, -0.35, b);
    basket.position.set(x, y, z);
    basket.scale.setScalar(s);
    city.add(basket);
    balloons.push(basket);
  }
  balloon(17, 17, 14, 1.5, "#f46332");
  if (growth >= 4) {
    balloon(-9, 7, -7, 1.12, "#ec497f");
    balloon(9, 6, -9, 1.3, "#2084cf");
  }
  const rotors: T.Group[] = [];
  for (const [x, z] of [
    [-44, -36],
    [-34, -43],
    [28, -50],
    [36, -41],
    [46, -35],
  ]) {
    put(x, 0, z, 0.46, 15, 0.46, white, round);
    const rotor = new T.Group();
    rotor.position.set(x, 15, z + 0.38);
    rotor.rotation.y = 0.46;
    for (let i = 0; i < 3; i++) {
      const blade = new T.Mesh(
        new T.ConeGeometry(0.35, 6, 5),
        new T.MeshLambertMaterial({ color: white }),
      );
      blade.rotation.z = (i * Math.PI * 2) / 3;
      blade.translateY(2.8);
      rotor.add(blade);
    }
    rotors.push(rotor);
    city.add(rotor);
  }
  const shade = document.createElement("canvas");
  shade.width = 64;
  shade.height = 64;
  const ctx = shade.getContext("2d")!;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "#102d23b0");
  gradient.addColorStop(0.53, "#16372654");
  gradient.addColorStop(1, "#16372600");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new T.CanvasTexture(shade);
  const shadows = new T.InstancedMesh(
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    }),
    shadeSpots.length,
  );
  shadeSpots.forEach(([x, y, z, w, d], i) => {
    dummy.position.set(x, y, z);
    dummy.scale.set(w, d, 1);
    dummy.rotation.set(-Math.PI / 2, 0, 0);
    dummy.updateMatrix();
    shadows.setMatrixAt(i, dummy.matrix);
  });
  city.add(shadows);
  const material = new T.MeshLambertMaterial();
  for (const [geo, items] of batches) {
    const zones = new Map<string, typeof items>();
    for (const item of items) {
      const pos = item.matrix.elements;
      const key = Math.floor(pos[12] / 30) + "," + Math.floor(pos[14] / 30);
      if (!zones.has(key)) zones.set(key, []);
      zones.get(key)!.push(item);
    }
    for (const zone of zones.values()) {
      // Keep tiny details at the tail of each buffer. Orbit can skip them
      // without uploading new transforms or changing the static shadow pass.
      const mesh = new T.InstancedMesh(geo, material, zone.length);
      if (geo === cube) {
        const sizeOf = (m: T.Matrix4) =>
          Math.max(
            Math.abs(m.elements[0]),
            Math.abs(m.elements[2]),
            Math.abs(m.elements[10]),
          );
        // Keep architectural uprights through camera interaction.
        const structural = ({ matrix }: (typeof zone)[number]) =>
          sizeOf(matrix) >= 0.22 || matrix.elements[5] >= 1;
        const main = zone.filter(structural);
        const detail = zone.filter((item) => !structural(item));
        zone.splice(0, zone.length, ...main, ...detail);
        layers.push({ mesh, full: zone.length, compact: main.length });
      }
      zone.forEach(({ matrix, color }, i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, color);
      });
      if (geo === foliage) {
        // Distant groves keep the compact silhouette even at rest.
        const distant = zone.every(
          ({ matrix: { elements: m } }) =>
            Math.abs(m[12]) > 38 || Math.abs(m[14]) > 36,
        );
        if (!distant) crowns.push(mesh);
        if (light || distant) mesh.geometry = sparse;
      }
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      city.add(mesh);
    }
  }
  const walkers = citizens(light);
  city.add(walkers.group);
  // Three east-west roads, two directions and four equally spaced slots per
  // lane. Vehicles reset in the fog at the outer edge, never on the quay.
  const traffic = new T.InstancedMesh(cube, material, 24 * 7);
  traffic.instanceMatrix.setUsage(T.DynamicDrawUsage);
  traffic.frustumCulled = false;
  traffic.raycast = () => {};
  traffic.name = "Angkutan";
  city.add(traffic);
  const car = new T.Object3D(),
    paint = new T.Color();
  let initial = true;
  function body(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    tint: number,
  ) {
    car.position.set(x, y, z);
    car.scale.set(w, h, d);
    car.updateMatrix();
    if (initial) traffic.setColorAt(traffic.count, paint.setHex(tint));
    traffic.setMatrixAt(traffic.count++, car.matrix);
  }
  const paints = [0xf6f0d5, 0xe45434, 0x039395, 0xffba29];
  function animate(t: number) {
    walkers.update(t);
    if (!light) {
      balloons.forEach((b, i) => (b.rotation.y = t * 0.09 + i));
      rotors.forEach((r, i) => (r.rotation.z = i + t * 0.45));
    }
    traffic.count = 0;
    for (let i = 0; i < 24; i++) {
      const row = i % 3,
        lane = i % 6,
        side = i % 2 ? 1 : -1;
      const x =
        (((108 + lane * 17 + Math.floor(i / 6) * 54 + t * (3.2 + lane * 0.28)) %
          216) -
          108) *
        side;
      const z = (row - 2) * 18 + side * 0.73;
      const truck = i === 2 || i === 13,
        bus = !truck && i % 4 === 0;
      const length = bus ? 3.3 : truck ? 2.52 : 1.55;
      const tint = truck ? 0x128559 : paints[(i + row) % 4];
      body(x, 0.385, z, length, 0.44, 0.78, tint);
      if (truck) {
        body(x - side * 0.4, 0.82, z, 1.61, 0.79, 0.84, 0x35994b);
        body(x + side * 0.83, 0.78, z, 0.75, 0.4, 0.72, 0x255d65);
        body(x + side * 0.83, 1.02, z, 0.87, 0.08, 0.76, 0xffb626);
        body(x - side * 0.4, 0.82, z, 0.3, 0.3, 0.85, 0xf6f4d4);
      } else {
        body(x, 0.68, z, bus ? 3.19 : 0.91, bus ? 0.36 : 0.26, 0.72, 0x23495b);
        body(x, bus ? 0.89 : 0.84, z, bus ? 3.23 : 0.88, 0.09, 0.73, 0xfff7dc);
        if (bus) body(x + side * 0.97, 0.66, z, 0.38, 0.52, 0.75, 0xadcbd1);
      }
      for (let end = -1; end <= 1; end += 2)
        body(x + end * length * 0.32, 0.197, z, 0.28, 0.28, 0.807, 0x233034);
    }
    initial = false;
    traffic.instanceMatrix.needsUpdate = true;
  }
  animate(0);
  return {
    city,
    animate,
    motion(moving: boolean) {
      for (const { mesh, full, compact } of layers)
        mesh.count = moving ? compact : full;
      for (const mesh of crowns)
        mesh.geometry = light || moving ? sparse : foliage;
    },
    dispose() {
      texture.dispose();
      const geometries = new Set<T.BufferGeometry>([sparse, foliage]);
      const materials = new Set<T.Material>();
      city.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          geometries.add(obj.geometry);
          materials.add(obj.material);
          if (obj instanceof T.InstancedMesh) obj.dispose();
        }
      });
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
