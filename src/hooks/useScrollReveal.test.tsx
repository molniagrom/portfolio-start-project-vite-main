import {act, fireEvent, render, screen} from "@testing-library/react";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {useScrollReveal} from "./useScrollReveal";

const controls = vi.hoisted(() => ({start: vi.fn(), stop: vi.fn(), set: vi.fn()}));

vi.mock("framer-motion", async (importOriginal) => ({
    ...await importOriginal<typeof import("framer-motion")>(),
    useAnimationControls: () => controls,
}));

let notify: IntersectionObserverCallback;
const observe = vi.fn();
const disconnect = vi.fn();

const Harness = ({delay = 0, stagger = 0}: {delay?: number; stagger?: number}) => {
    const {ref, revealImmediately} = useScrollReveal(delay, stagger);
    return <div ref={ref} onFocusCapture={revealImmediately}>Visible content<button>Focus me</button></div>;
};

const enterViewport = (isIntersecting: boolean) => {
    act(() => notify([{isIntersecting} as IntersectionObserverEntry], {} as IntersectionObserver));
};

beforeEach(() => {
    vi.clearAllMocks();
    controls.start.mockResolvedValue(undefined);
    vi.stubGlobal("IntersectionObserver", vi.fn(function (callback: IntersectionObserverCallback) {
        notify = callback;
        return {observe, disconnect};
    }));
});

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("Scroll reveal", () => {
    it("keeps content visible by default and animates only on the first intersection", () => {
        render(<Harness delay={0.16}/>);
        expect(screen.getByText("Visible content")).toBeVisible();
        expect(controls.start).not.toHaveBeenCalled();
        expect(controls.set).not.toHaveBeenCalled();
        enterViewport(false);
        expect(controls.start).not.toHaveBeenCalled();
        enterViewport(true);
        expect(controls.start).toHaveBeenCalledWith({
            opacity: [0, 1],
            y: [20, 0],
            transition: {duration: 0.7, ease: "easeOut", delay: 0.16},
        });
        expect(disconnect).toHaveBeenCalled();
        enterViewport(false);
        enterViewport(true);
        expect(controls.start).toHaveBeenCalledTimes(1);
    });

    it("caps stagger delays and disconnects when unmounted", () => {
        const {unmount} = render(<Harness delay={2}/>);
        enterViewport(true);
        expect(controls.start.mock.calls[0][0].transition.delay).toBe(0.32);
        unmount();
        expect(disconnect).toHaveBeenCalled();
        expect(controls.stop).toHaveBeenCalled();
    });

    it("staggers siblings in the same row and restarts the sequence on the next row", () => {
        const {unmount} = render(<><Harness stagger={0.08}/><Harness stagger={0.08}/></>);
        enterViewport(true);
        expect(controls.start.mock.calls[0][0].transition.delay).toBe(0.08);
        unmount();
        controls.start.mockClear();
        const {container} = render(<><Harness stagger={0.08}/><Harness stagger={0.08}/></>);
        Object.defineProperty(container.children[1], "offsetTop", {value: 200});
        enterViewport(true);
        expect(controls.start.mock.calls[0][0].transition.delay).toBe(0);
    });

    it("does not animate when reduced motion is requested", () => {
        vi.spyOn(window, "matchMedia").mockReturnValue({
            matches: true,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        } as unknown as MediaQueryList);
        render(<Harness/>);
        expect(observe).not.toHaveBeenCalled();
        expect(controls.start).not.toHaveBeenCalled();
        expect(controls.set).toHaveBeenCalledWith({opacity: 1, y: 0});
    });

    it("keeps content available without Intersection Observer", () => {
        vi.stubGlobal("IntersectionObserver", undefined);
        render(<Harness/>);
        expect(screen.getByText("Visible content")).toBeVisible();
        expect(controls.start).not.toHaveBeenCalled();
    });

    it("immediately reveals focused content and does not animate it afterwards", () => {
        render(<Harness/>);
        fireEvent.focus(screen.getByRole("button", {name: "Focus me"}));
        expect(controls.set).toHaveBeenCalledWith({opacity: 1, y: 0});
        enterViewport(true);
        expect(controls.start).not.toHaveBeenCalled();
    });
});
