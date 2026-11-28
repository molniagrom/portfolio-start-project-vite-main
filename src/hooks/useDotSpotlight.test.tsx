import {act, fireEvent, render, screen} from "@testing-library/react";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {MotionValue} from "framer-motion";
import {useDotSpotlight} from "./useDotSpotlight";

vi.mock("framer-motion", async (importOriginal) => ({
    ...await importOriginal<typeof import("framer-motion")>(),
    useSpring: (value: MotionValue<number>) => value,
    useMotionTemplate: () => "none",
}));

let spotlight: ReturnType<typeof useDotSpotlight>;
let frames: FrameRequestCallback[];
let desktop: boolean;
let reduced: boolean;

const Harness = () => {
    spotlight = useDotSpotlight();
    return <section ref={spotlight.ref}>About me</section>;
};

const movePointer = (pointerType = "mouse") => {
    const event = new MouseEvent("pointermove", {clientX: 150, clientY: 100});
    Object.defineProperty(event, "pointerType", {value: pointerType});
    fireEvent(screen.getByText("About me"), event);
};

beforeEach(() => {
    frames = [];
    desktop = true;
    reduced = false;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
        get matches() {
            return query.includes("prefers-reduced-motion") ? reduced : desktop;
        },
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    } as unknown as MediaQueryList));
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
        frames.push(callback);
        return frames.length;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
});

afterEach(() => vi.restoreAllMocks());

describe("Desktop dot spotlight", () => {
    it("coalesces mouse moves into a single frame and hides on pointer leave", () => {
        render(<Harness/>);
        expect(spotlight.glowStyle.opacity.get()).toBe(0);
        movePointer();
        movePointer();
        expect(window.requestAnimationFrame).toHaveBeenCalledTimes(1);
        act(() => frames[0](0));
        expect(spotlight.glowStyle.opacity.get()).toBe(1);
        fireEvent.pointerLeave(screen.getByText("About me"));
        expect(spotlight.glowStyle.opacity.get()).toBe(0);
    });

    it("does not track touch input or tablet and mobile pointers", () => {
        render(<Harness/>);
        movePointer("touch");
        desktop = false;
        movePointer();
        expect(window.requestAnimationFrame).not.toHaveBeenCalled();
        expect(spotlight.glowStyle.opacity.get()).toBe(0);
    });

    it("disables interaction for reduced motion", () => {
        reduced = true;
        render(<Harness/>);
        movePointer();
        expect(window.requestAnimationFrame).not.toHaveBeenCalled();
    });

    it("cancels queued updates and removes listeners on unmount", () => {
        const {unmount} = render(<Harness/>);
        const section = screen.getByText("About me");
        const removeListener = vi.spyOn(section, "removeEventListener");
        movePointer();
        unmount();
        expect(window.cancelAnimationFrame).toHaveBeenCalledWith(1);
        expect(removeListener).toHaveBeenCalledWith("pointermove", expect.any(Function));
        expect(spotlight.glowStyle.opacity.get()).toBe(0);
    });
});
