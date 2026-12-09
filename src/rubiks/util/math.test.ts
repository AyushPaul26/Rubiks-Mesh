import {describe, expect, it} from "vitest";
import {Vector2, Vector3} from "three";
import {equalDirection, getAngleBetweenTwoVector2} from "./math";

describe("getAngleBetweenTwoVector2", () => {
    it("returns 0 for parallel vectors", () => {
        const angle = getAngleBetweenTwoVector2(new Vector2(1, 0), new Vector2(5, 0));
        expect(angle).toBeCloseTo(0, 10);
    });

    it("returns Math.PI / 2 for perpendicular vectors", () => {
        const angle = getAngleBetweenTwoVector2(new Vector2(1, 0), new Vector2(0, 1));
        expect(angle).toBeCloseTo(Math.PI / 2, 10);
    });

    it("returns Math.PI for opposite vectors", () => {
        const angle = getAngleBetweenTwoVector2(new Vector2(1, 0), new Vector2(-1, 0));
        expect(angle).toBeCloseTo(Math.PI, 10);
    });

    it("is scale invariant", () => {
        const angle = getAngleBetweenTwoVector2(new Vector2(2, 2), new Vector2(-3, 3));
        expect(angle).toBeCloseTo(Math.PI / 2, 10);
    });

    it("resolves small angles at precision boundary", () => {
        const angle = getAngleBetweenTwoVector2(new Vector2(1, 0), new Vector2(1, 0.001));
        expect(angle).toBeGreaterThan(0);
        expect(angle).toBeLessThan(0.01);
    });
});

describe("equalDirection", () => {
    it("is true for vectors pointing the same way", () => {
        expect(equalDirection(new Vector3(1, 0, 0), new Vector3(2, 0, 0))).toBe(true);
    });

    it("is false for opposite vectors", () => {
        expect(equalDirection(new Vector3(1, 0, 0), new Vector3(-1, 0, 0))).toBe(false);
    });

    it("respects the precision parameter", () => {
        // ~0.197 rad > default 0.1 precision
        expect(equalDirection(new Vector3(1, 0, 0), new Vector3(1, 0.2, 0))).toBe(false);
        // ~0.05 rad < 0.1 precision
        expect(equalDirection(new Vector3(1, 0, 0), new Vector3(1, 0.05, 0), 0.1)).toBe(true);
    });

    it("respects a custom precision value", () => {
        expect(equalDirection(new Vector3(1, 0, 0), new Vector3(1, 0.2, 0), 0.3)).toBe(true);
    });
});
