import {afterEach, beforeAll, beforeEach, describe, expect, it, vi} from "vitest";
import {Timer} from "./timer";

// Timer uses window.setInterval/clearInterval; in the Node test
// environment these live on globalThis.
beforeAll(() => {
    (globalThis as unknown as {window: unknown}).window = globalThis;
});

describe("Timer", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("ticks down once per second and reports via onTick", () => {
        const timer = new Timer(5);
        const onTick = vi.fn();

        timer.start(onTick);
        vi.advanceTimersByTime(3000);

        expect(onTick).toHaveBeenCalledTimes(3);
        expect(onTick).toHaveBeenLastCalledWith(2);
        expect(timer.getRemainingTime()).toBe(2);
    });

    it("calls onComplete when the countdown reaches zero", () => {
        const timer = new Timer(2);
        const onComplete = vi.fn();

        timer.start(undefined, onComplete);
        vi.advanceTimersByTime(2000);

        expect(onComplete).toHaveBeenCalledTimes(1);
        expect(timer.isTimerRunning()).toBe(false);
    });

    it("stops ticking after stop()", () => {
        const timer = new Timer(10);
        const onTick = vi.fn();

        timer.start(onTick);
        vi.advanceTimersByTime(1000);
        timer.stop();
        vi.advanceTimersByTime(5000);

        expect(onTick).toHaveBeenCalledTimes(1);
        expect(timer.isTimerRunning()).toBe(false);
    });

    it("reset() restores the full duration and halts the timer", () => {
        const timer = new Timer(10);

        timer.start();
        vi.advanceTimersByTime(4000);
        timer.reset();

        expect(timer.getRemainingTime()).toBe(10);
        expect(timer.isTimerRunning()).toBe(false);
    });

    it("formats remaining time as mm:ss", () => {
        const timer = new Timer(65);
        expect(timer.getFormattedTime()).toBe("01:05");
    });

    it("setTotalTime() updates both the total and the remaining time", () => {
        const timer = new Timer(60);
        timer.setTotalTime(30);
        expect(timer.getRemainingTime()).toBe(30);
    });

    it("start() is idempotent while already running", () => {
        const timer = new Timer(10);
        const onTick = vi.fn();

        timer.start(onTick);
        timer.start(onTick);
        vi.advanceTimersByTime(1000);

        expect(onTick).toHaveBeenCalledTimes(1);
    });
});
