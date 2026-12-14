import { it, expect, vi } from "vitest";
import * as T from "three";
import { district } from "./district";
import { paths } from "./footpaths";

it.each([false, true])(
  "keeps the bank glazing clear and paths passable (economy=%s)",
  (light) => {
    // The only canvas in district() draws a contact shadow. Inspect actual
    // instance transforms without depending on raster precision or WebGL.
    vi.stubGlobal("document", {
      createElement: () => ({
        getContext: () => ({
          createRadialGradient: () => ({ addColorStop() {} }),
          fillRect() {},
        }),
      }),
    });
    try {
      const model = district(light, 4);
      const matrix = new T.Matrix4(),
        box = new T.Box3();
      const obstacles: T.Box3[] = [];
      const faces: number[] = [];
      const probe = new T.Vector3(-3.64, 3.15, 9.8);
      for (const node of model.city.children) {
        if (!(node instanceof T.InstancedMesh) || node.name === "Angkutan")
          continue;
        const g = node.geometry;
        if (!(g instanceof T.BoxGeometry || g instanceof T.CylinderGeometry))
          continue;
        g.computeBoundingBox();
        for (let i = 0; i < node.count; i++) {
          node.getMatrixAt(i, matrix);
          box.copy(g.boundingBox!).applyMatrix4(matrix);
          if (
            box.min.x < probe.x &&
            box.max.x > probe.x &&
            box.min.y < probe.y &&
            box.max.y > probe.y &&
            Math.abs(box.max.z - probe.z) < 0.001
          )
            faces.push(box.max.z);
          if (
            box.min.y > 1.49 ||
            box.max.y < 0.25 ||
            box.max.x < -23 ||
            box.min.x > 45 ||
            box.max.z < -30 ||
            box.min.z > 35
          )
            continue;
          if (g instanceof T.CylinderGeometry && box.max.x - box.min.x > 2)
            continue; // circular clearances checked separately
          obstacles.push(box.clone());
        }
      }
      model.dispose();
      expect(faces).toHaveLength(1);
      for (const path of paths) {
        for (const edge of path.edges) {
          const steps = Math.ceil(edge.length / 0.1);
          for (let j = 0; j < steps; j++) {
            const x = edge.x + (edge.dx * j) / steps,
              z = edge.z + (edge.dz * j) / steps;
            for (const { min, max } of obstacles) {
              if (max.y <= path.height + 0.02 || min.y >= path.height + 1.14)
                continue;
              if (
                x > min.x - 0.2 &&
                x < max.x + 0.2 &&
                z > min.z - 0.2 &&
                z < max.z + 0.2
              )
                throw Error(
                  JSON.stringify({ role: path.role, x, z, min, max }),
                );
            }
          }
        }
      }
    } finally {
      vi.unstubAllGlobals();
    }
  },
);
