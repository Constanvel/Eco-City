import * as T from "three";
import { residents, sample, type Resident } from "./residents";

const coats = [
  0xde4b36, 0x007966, 0xf59b19, 0x2b60bd, 0x983686, 0xf45a24, 0x00a7ad,
];
const complexions = [0xd18b55, 0x955335, 0xffb97d, 0xb97148];
const navy = 0x173457,
  ink = 0x302120,
  cream = 0xfff4d5;

// A fixed set of parts per character, grouped by shape rather than person.
// Author local poses relative to the soles, forward along +Z.
export function citizens(light: boolean) {
  const people = residents(light);
  const group = new T.Group();
  group.name = "Warga";
  const cloth = new T.MeshLambertMaterial();
  function batch(
    name: string,
    geometry: T.BufferGeometry,
    max: number,
    material: T.Material = cloth,
  ) {
    const mesh = new T.InstancedMesh(geometry, material, people.length * max);
    mesh.name = name;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.raycast = () => {};
    // Enclose all six circuits even when the first sampled pose is off screen.
    mesh.boundingSphere = new T.Sphere(new T.Vector3(9, 1, 2), 55);
    group.add(mesh);
    return mesh;
  }
  const boxes = batch("Pakaian", new T.BoxGeometry(), 13);
  const curves = batch("Wajah", new T.SphereGeometry(0.5, 8, 5), 5);
  const shade = batch(
    "Langkah",
    new T.CircleGeometry(1, 10),
    1,
    new T.MeshBasicMaterial({
      color: 0x19312e,
      opacity: 0.26,
      transparent: true,
      depthWrite: false,
    }),
  );
  const color = new T.Color(),
    part = new T.Object3D(),
    root = new T.Object3D();
  let init = true;
  function draw(
    mesh: T.InstancedMesh,
    tint: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    tilt = 0,
  ) {
    part.position.set(x, y, z);
    part.rotation.x = tilt;
    part.scale.set(w, h, d);
    part.updateMatrix();
    part.matrix.premultiply(root.matrix);
    if (init) mesh.setColorAt(mesh.count, color.setHex(tint));
    mesh.setMatrixAt(mesh.count++, part.matrix);
  }
  function pose(r: Resident, index: number, t: number) {
    const { id, stride, speed, heading, x, y, z, path, activity } = r;
    const skin = complexions[id % complexions.length],
      role = path.role;
    const cap = role === "gardener" || role === "sorter";
    const coat = role === "sorter" ? 0x079459 : coats[id % coats.length];
    const parcel = role === "collector" && id % 2 === 0;
    const work = activity * (0.5 + 0.5 * Math.sin(t * 4 + id));
    const lean = role === "gardener" ? work * 0.17 : 0;
    const swing = Math.sin(stride) * speed;
    const bounce = speed * 0.024 * Math.abs(Math.sin(stride));
    const height = role === "student" ? 0.94 : 1 + (id % 3) * 0.043;
    root.position.set(x, y, z);
    root.rotation.y = heading;
    root.scale.setScalar(height);
    root.updateMatrix();
    part.position.set(x + 0.035, y + 0.012, z + 0.02);
    part.rotation.x = -Math.PI / 2;
    part.scale.set(0.25, 0.16, 1);
    part.updateMatrix();
    shade.setMatrixAt(index, part.matrix);
    const hip = 0.345 + bounce;
    draw(
      boxes,
      coat,
      0,
      hip + 0.16 - lean * 0.3,
      lean * 0.55,
      0.29,
      0.36,
      0.205,
      lean * 2,
    );
    draw(
      curves,
      skin,
      0,
      hip + 0.48 - lean * 0.64,
      0.012 + lean,
      0.342,
      0.38,
      0.336,
    );
    draw(
      curves,
      cap ? 0xffab21 : ink,
      0,
      hip + 0.59 - lean * 0.64,
      lean - 0.025,
      0.365,
      0.222,
      0.362,
    );
    if (!cap && id % 3 === 0)
      draw(curves, ink, 0, hip + 0.66, -0.112, 0.17, 0.15, 0.17);
    if (cap)
      draw(
        boxes,
        0xffb521,
        0,
        hip + 0.56 - lean * 0.64,
        0.124 + lean,
        0.36,
        0.04,
        0.22,
      );
    if (role === "student") {
      draw(boxes, navy, 0, hip + 0.145, -0.136, 0.235, 0.27, 0.14);
      draw(boxes, 0xffcf42, 0, hip + 0.12, -0.207, 0.18, 0.075, 0.018);
    }
    if (role === "sorter")
      draw(boxes, 0xeaff4f, 0, hip + 0.18, 0, 0.3, 0.06, 0.22);
    for (let side = -1; side <= 1; side += 2) {
      const step = side * swing;
      const leg = step * 0.53;
      draw(
        boxes,
        navy,
        side * 0.081,
        hip - 0.15,
        -0.145 * Math.sin(leg),
        0.112,
        0.3,
        0.12,
        leg,
      );
      draw(
        boxes,
        ink,
        side * 0.081,
        0.047 + 0.068 * Math.max(0, -side * Math.cos(stride) * speed),
        0.027 - 0.282 * Math.sin(leg),
        0.129,
        0.094,
        0.183,
      );
      const arm = parcel
        ? -0.98 + work * 0.28
        : role === "neighbour" && side === 1
          ? -step * 0.45 - activity * 1.65 - work * 0.64
          : -step * 0.45 - lean * 4 - (role === "sorter" ? work : 0);
      const ax = side * 0.174;
      draw(
        boxes,
        coat,
        ax,
        hip + 0.257 - 0.13 * Math.cos(arm),
        lean - 0.13 * Math.sin(arm),
        0.096,
        0.26,
        0.113,
        arm,
      );
      draw(
        curves,
        skin,
        ax,
        hip + 0.257 - 0.292 * Math.cos(arm),
        lean - 0.292 * Math.sin(arm),
        0.115,
        0.128,
        0.119,
      );
      draw(
        boxes,
        ink,
        side * 0.072,
        hip + 0.47 - lean * 0.64,
        lean + 0.168,
        0.027,
        0.039,
        0.026,
      );
    }
    if (parcel) {
      draw(
        boxes,
        0xce773d,
        0,
        hip + 0.135 - work * 0.052,
        0.236,
        0.292,
        0.229,
        0.243,
      );
      draw(
        boxes,
        cream,
        0,
        hip + 0.135 - work * 0.052,
        0.236,
        0.05,
        0.234,
        0.248,
      );
    }
  }
  function update(seconds: number) {
    boxes.count = curves.count = 0;
    for (let i = 0; i < people.length; i++) {
      const person = people[i];
      sample(person, seconds);
      pose(person, i, seconds);
    }
    boxes.instanceMatrix.needsUpdate =
      curves.instanceMatrix.needsUpdate =
      shade.instanceMatrix.needsUpdate =
        true;
    init = false;
  }
  update(0);
  return { group, update };
}
