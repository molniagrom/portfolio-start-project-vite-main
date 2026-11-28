import {act, fireEvent, render} from "@testing-library/react";
import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {SiteBackground} from "./SiteBackground";

const renderer = vi.hoisted(() => ({render: vi.fn(), dispose: vi.fn()}));
const createRenderer = vi.hoisted(() => vi.fn());
vi.mock("./silkRenderer", () => ({createSilkRenderer: createRenderer}));
let frames: FrameRequestCallback[];

beforeEach(() => {
    vi.clearAllMocks();
    frames = [];
    createRenderer.mockReturnValue(renderer);
    vi.stubGlobal("WebGLRenderingContext", class {});
    vi.spyOn(document, "hidden", "get").mockReturnValue(false);
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
        matches: !query.includes("prefers-reduced-motion"),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    } as unknown as MediaQueryList));
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
        frames.push(callback);
        return frames.length;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
});

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("Site background", () => {
    it("is decorative and does not intercept interactions", () => {
        const {container} = render(<SiteBackground/>);
        const background = container.firstElementChild!;
        expect(background).toHaveAttribute("aria-hidden", "true");
        expect(background).toHaveAttribute("data-paused", "false");
        expect(getComputedStyle(background).pointerEvents).toBe("none");
        expect(background.querySelector("canvas")).toBeInTheDocument();
        expect(renderer.render).toHaveBeenCalledWith(0, 0, 0);
    });

    it("pauses in an inactive tab and resumes when it becomes visible", () => {
        const {container, unmount} = render(<SiteBackground/>);
        const background = container.firstElementChild!;
        vi.spyOn(document, "hidden", "get").mockReturnValue(true);
        act(() => document.dispatchEvent(new Event("visibilitychange")));
        expect(background).toHaveAttribute("data-paused", "true");
        vi.spyOn(document, "hidden", "get").mockReturnValue(false);
        act(() => document.dispatchEvent(new Event("visibilitychange")));
        expect(background).toHaveAttribute("data-paused", "false");
        const removeListener = vi.spyOn(document, "removeEventListener");
        unmount();
        expect(removeListener).toHaveBeenCalledWith("visibilitychange", expect.any(Function));
        expect(renderer.dispose).toHaveBeenCalled();
    });

    it("renders a static frame for reduced motion without scheduling animation", () => {
        vi.spyOn(window, "matchMedia").mockReturnValue({matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn()} as unknown as MediaQueryList);
        render(<SiteBackground/>);
        expect(renderer.render).toHaveBeenCalledTimes(1);
        expect(window.requestAnimationFrame).not.toHaveBeenCalled();
    });

    it("smoothly changes shader coordinates when the mouse moves", () => {
        render(<SiteBackground/>);
        const event = new MouseEvent("pointermove", {clientX: window.innerWidth, clientY: 0});
        Object.defineProperty(event, "pointerType", {value: "mouse"});
        fireEvent(window, event);
        act(() => frames[0](0));
        act(() => frames[1](40));
        const latest = renderer.render.mock.calls[renderer.render.mock.calls.length - 1];
        expect(latest[1]).toBeGreaterThan(0);
        expect(latest[1]).toBeLessThan(1);
        expect(latest[2]).toBeGreaterThan(0);
    });

    it("does not follow touch input", () => {
        render(<SiteBackground/>);
        const event = new MouseEvent("pointermove", {clientX: window.innerWidth, clientY: 0});
        Object.defineProperty(event, "pointerType", {value: "touch"});
        fireEvent(window, event);
        act(() => frames[0](0));
        act(() => frames[1](40));
        expect(renderer.render).toHaveBeenLastCalledWith(expect.any(Number), 0, 0);
    });

    it("keeps a static background when WebGL is unavailable", () => {
        createRenderer.mockReturnValue(null);
        const {container} = render(<SiteBackground/>);
        expect(getComputedStyle(container.querySelector("canvas")!).opacity).toBe("0");
        expect(getComputedStyle(container.firstElementChild!).backgroundImage).toContain("gradient");
        expect(window.requestAnimationFrame).not.toHaveBeenCalled();
    });

    it("falls back on context loss and rebuilds the renderer after restoration", () => {
        const {container} = render(<SiteBackground/>);
        const canvas = container.querySelector("canvas")!;
        fireEvent(canvas, new Event("webglcontextlost", {cancelable: true}));
        expect(getComputedStyle(canvas).opacity).toBe("0");
        fireEvent(canvas, new Event("webglcontextrestored"));
        expect(createRenderer).toHaveBeenCalledTimes(2);
        expect(getComputedStyle(canvas).opacity).toBe("1");
    });
});
