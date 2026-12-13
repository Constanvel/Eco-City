import { describe, expect, it } from "vitest";
import {
  FACILITIES,
  FACILITY_CATEGORIES,
  filterFacilities,
  getFacilitiesBounds,
  MATERIAL_ORDER,
  MATERIALS,
} from "./facilities";

describe("Waste Bank Explorer facility dataset and filters", () => {
  it("marks all facilities as simulated Purwokerto locations with valid metadata", () => {
    expect(FACILITIES.length).toBe(8);
    for (const facility of FACILITIES) {
      expect(facility.isDemo).toBe(true);
      expect(FACILITY_CATEGORIES[facility.category]).toBeDefined();
      expect(facility.materials.length).toBeGreaterThan(0);
      for (const mat of facility.materials) {
        expect(MATERIALS[mat]).toBeDefined();
      }
      const [lng, lat] = facility.coordinates;
      expect(lng).toBeGreaterThan(109.2);
      expect(lng).toBeLessThan(109.3);
      expect(lat).toBeGreaterThan(-7.46);
      expect(lat).toBeLessThan(-7.39);
    }
  });

  it("filters by every material chip accurately", () => {
    expect(
      filterFacilities(FACILITIES, {
        query: "",
        material: "semua",
        category: "semua",
      }),
    ).toHaveLength(FACILITIES.length);

    for (const material of MATERIAL_ORDER) {
      const results = filterFacilities(FACILITIES, {
        query: "",
        material,
        category: "semua",
      });
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((f) => f.materials.includes(material))).toBe(true);
    }
  });

  it("supports combined keyword search, material filter, and category filter", () => {
    const b3InNorth = filterFacilities(FACILITIES, {
      query: "Grendeng",
      material: "elektronik",
      category: "drop-point-b3",
    });
    expect(b3InNorth.map((f) => f.id)).toEqual(["pojok-grendeng"]);

    const aliasSearch = filterFacilities(FACILITIES, {
      query: "b3",
      material: "semua",
      category: "semua",
    });
    expect(aliasSearch.length).toBeGreaterThanOrEqual(2);

    const empty = filterFacilities(FACILITIES, {
      query: "Antarktika",
      material: "semua",
      category: "semua",
    });
    expect(empty).toHaveLength(0);
  });

  it("computes padded bounding boxes around filtered facilities", () => {
    const [[minLng, minLat], [maxLng, maxLat]] = getFacilitiesBounds([
      FACILITIES[0],
    ]);
    expect(minLng).toBeLessThan(FACILITIES[0].coordinates[0]);
    expect(maxLng).toBeGreaterThan(FACILITIES[0].coordinates[0]);
    expect(minLat).toBeLessThan(FACILITIES[0].coordinates[1]);
    expect(maxLat).toBeGreaterThan(FACILITIES[0].coordinates[1]);
  });
});
