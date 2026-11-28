import {useEffect, useRef, useState} from "react";
import {createSilkRenderer} from "../components/silkRenderer";
import {useReducedMotion} from "./useReducedMotion";

export const useSilkBackground = () => {
    const ref = useRef<HTMLCanvasElement>(null);
    const reducedMotion = useReducedMotion();
    const [ready, setReady] = useState(false);
    const [paused, setPaused] = useState(() => typeof document !== "undefined" && document.hidden);
    const [generation, setGeneration] = useState(0);

    useEffect(() => {
        const canvas = ref.current;
        setReady(false);
        if (!canvas || typeof WebGLRenderingContext === "undefined") return;
        let renderer: ReturnType<typeof createSilkRenderer>;
        try {
            renderer = createSilkRenderer(canvas);
        } catch {
            return;
        }
        if (!renderer) return;
        const activeRenderer = renderer;
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
        let frame: number | null = null;
        let previousTime: number | null = null;
        let elapsed = 0;
        let lastDraw = 0;
        let lost = false;
        const target = {x: 0, y: 0};
        const pointer = {x: 0, y: 0};

        const draw = () => {
            if (!lost) activeRenderer.render(elapsed, pointer.x, pointer.y);
        };
        const tick = (timestamp: number) => {
            frame = null;
            if (lost || document.hidden || reducedMotion) return;
            const delta = previousTime === null ? 0 : Math.min(timestamp - previousTime, 100);
            previousTime = timestamp;
            elapsed += delta / 1000;
            const smoothing = 1 - Math.exp(-delta / 180);
            pointer.x += (target.x - pointer.x) * smoothing;
            pointer.y += (target.y - pointer.y) * smoothing;
            const interval = window.innerWidth <= 577 ? 1000 / 24 : 1000 / 30;
            if (timestamp - lastDraw >= interval) {
                draw();
                lastDraw = timestamp;
            }
            frame = window.requestAnimationFrame(tick);
        };
        const stop = () => {
            if (frame !== null) window.cancelAnimationFrame(frame);
            frame = null;
            previousTime = null;
        };
        const resume = () => {
            if (!reducedMotion && !document.hidden && !lost && frame === null) frame = window.requestAnimationFrame(tick);
        };
        const resize = () => {
            const scale = window.innerWidth <= 577 ? 0.6 : 0.75;
            const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * scale;
            canvas.width = Math.max(1, Math.round(window.innerWidth * ratio));
            canvas.height = Math.max(1, Math.round(window.innerHeight * ratio));
            draw();
        };
        const move = (event: PointerEvent) => {
            if (reducedMotion || !finePointer.matches || event.pointerType === "touch") return;
            target.x = Math.max(-1, Math.min(1, event.clientX / Math.max(window.innerWidth, 1) * 2 - 1));
            target.y = Math.max(-1, Math.min(1, 1 - event.clientY / Math.max(window.innerHeight, 1) * 2));
        };
        const resetPointer = () => { target.x = 0; target.y = 0; };
        const visibility = () => {
            setPaused(document.hidden);
            if (document.hidden) stop();
            else resume();
        };
        const contextLost = (event: Event) => {
            event.preventDefault();
            lost = true;
            stop();
            setReady(false);
        };
        const contextRestored = () => setGeneration((value) => value + 1);
        const themeObserver = new MutationObserver(draw);
        themeObserver.observe(document.documentElement, {attributes: true, attributeFilter: ["data-theme"]});

        resize();
        setReady(true);
        resume();
        window.addEventListener("resize", resize, {passive: true});
        window.addEventListener("pointermove", move, {passive: true});
        window.addEventListener("blur", resetPointer);
        finePointer.addEventListener("change", resetPointer);
        document.addEventListener("visibilitychange", visibility);
        canvas.addEventListener("webglcontextlost", contextLost);
        canvas.addEventListener("webglcontextrestored", contextRestored);

        return () => {
            stop();
            themeObserver.disconnect();
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", move);
            window.removeEventListener("blur", resetPointer);
            finePointer.removeEventListener("change", resetPointer);
            document.removeEventListener("visibilitychange", visibility);
            canvas.removeEventListener("webglcontextlost", contextLost);
            canvas.removeEventListener("webglcontextrestored", contextRestored);
            activeRenderer.dispose();
        };
    }, [generation, reducedMotion]);

    return {ref, ready, paused};
};
