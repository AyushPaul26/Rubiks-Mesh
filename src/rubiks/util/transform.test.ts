import {describe, expect, it} from "vitest";
import {MathUtils, Object3D, Vector3} from "three";
import {ndcToScreen, rotateAroundWorldAxis} from "./transform";

describe("ndcToScreen", () => {
    it("maps the NDC origin to the screen center", () => {
        expect(ndcToScreen({x: 0, y: 0}, 800, 600)).toEqual({x: 400, y: 300});
    });

    it("maps NDC (-1, -1) to the bottom-left corner", () => {
        expect(ndcToScreen({x: -1, y: -1}, 800, 600)).toEqual({x: 0, y: 600});
    });

    it("maps NDC (1, 1) to the top-right corner", () => {
        expect(ndcToScreen({x: 1, y: 1}, 800, 600)).toEqual({x: 800, y: 0});
    });

    it("supports non-square viewports", () => {
        expect(ndcToScreen({x: 0, y: 0}, 1280, 720)).toEqual({x: 640, y: 360});
    });
});

describe("rotateAroundWorldAxis", () => {
    it("rotates an object 90 degrees around the world Y axis", () => {
        const object = new Object3D();
        rotateAroundWorldAxis(object, new Vector3(0, 1, 0), Math.PI / 2);

        expect(MathUtils.radToDeg(object.rotation.y)).toBeCloseTo(90, 5);
        expect(object.rotation.x).toBeCloseTo(0, 5);
        expect(object.rotation.z).toBeCloseTo(0, 5);
    });

    it("rotates an object 45 degrees around the world X axis", () => {
        const object = new Object3D();
        rotateAroundWorldAxis(object, new Vector3(1, 0, 0), Math.PI / 4);

        expect(MathUtils.radToDeg(object.rotation.x)).toBeCloseTo(45, 5);
    });
});
