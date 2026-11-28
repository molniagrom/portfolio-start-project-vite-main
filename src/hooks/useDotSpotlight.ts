import {useEffect, useRef} from "react";
import {useMotionTemplate, useMotionValue, useSpring} from "framer-motion";
import {useReducedMotion} from "./useReducedMotion";

export const useDotSpotlight = () => {
    const ref = useRef<HTMLElement>(null);
    const reducedMotion = useReducedMotion();
    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const visibility = useMotionValue(0);
    const smoothX = useSpring(pointerX, {stiffness: 180, damping: 28});
    const smoothY = useSpring(pointerY, {stiffness: 180, damping: 28});
    const opacity = useSpring(visibility, {stiffness: 150, damping: 25});
    const maskImage = useMotionTemplate`radial-gradient(180px circle at ${smoothX}px ${smoothY}px, black 0%, transparent 100%)`;

    useEffect(() => {
        const section = ref.current;
        if (!section || reducedMotion) return;
        const desktopPointer = window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)");
        let frame: number | null = null;
        let clientX = 0;
        let clientY = 0;

        const reset = () => {
            if (frame !== null) window.cancelAnimationFrame(frame);
            frame = null;
            visibility.set(0);
        };

        const move = (event: PointerEvent) => {
            if (!desktopPointer.matches || event.pointerType === "touch") return;
            clientX = event.clientX;
            clientY = event.clientY;
            if (frame !== null) return;
            frame = window.requestAnimationFrame(() => {
                frame = null;
                const bounds = section.getBoundingClientRect();
                const nextX = clientX - bounds.left;
                const nextY = clientY - bounds.top;
                if (visibility.get() === 0) {
                    smoothX.jump(nextX);
                    smoothY.jump(nextY);
                }
                pointerX.set(nextX);
                pointerY.set(nextY);
                visibility.set(1);
            });
        };

        section.addEventListener("pointermove", move, {passive: true});
        section.addEventListener("pointerleave", reset);
        section.addEventListener("pointercancel", reset);
        desktopPointer.addEventListener("change", reset);
        return () => {
            reset();
            section.removeEventListener("pointermove", move);
            section.removeEventListener("pointerleave", reset);
            section.removeEventListener("pointercancel", reset);
            desktopPointer.removeEventListener("change", reset);
        };
    }, [pointerX, pointerY, reducedMotion, smoothX, smoothY, visibility]);

    return {ref, glowStyle: {opacity, maskImage, WebkitMaskImage: maskImage}};
};
