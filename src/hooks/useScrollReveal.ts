import {useEffect, useRef} from "react";
import {useAnimationControls} from "framer-motion";
import {useReducedMotion} from "./useReducedMotion";

export const useScrollReveal = (delay = 0, stagger = 0) => {
    const ref = useRef<HTMLDivElement>(null);
    const revealed = useRef(false);
    const controls = useAnimationControls();
    const reducedMotion = useReducedMotion();

    const revealImmediately = () => {
        revealed.current = true;
        controls.stop();
        controls.set({opacity: 1, y: 0});
    };

    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        if (reducedMotion) {
            revealed.current = true;
            controls.stop();
            controls.set({opacity: 1, y: 0});
            return;
        }
        if (revealed.current) {
            controls.set({opacity: 1, y: 0});
            return;
        }
        if (typeof IntersectionObserver === "undefined") return;
        let active = true;

        const observer = new IntersectionObserver((entries) => {
            if (revealed.current) {
                observer.disconnect();
                return;
            }
            if (!active || !entries.some((entry) => entry.isIntersecting)) return;
            revealed.current = true;
            observer.disconnect();
            if (element.contains(document.activeElement)) return;
            const row = stagger > 0
                ? Array.from(element.parentElement?.children ?? []).filter((sibling) =>
                    sibling instanceof HTMLElement && Math.abs(sibling.offsetTop - element.offsetTop) < 2)
                : [];
            const rowDelay = Math.max(row.indexOf(element), 0) * stagger;
            void controls.start({
                opacity: [0, 1],
                y: [20, 0],
                transition: {duration: 0.7, ease: "easeOut", delay: Math.min(Math.max(delay + rowDelay, 0), 0.32)},
            }).catch(() => {
                if (active) controls.set({opacity: 1, y: 0});
            });
        }, {rootMargin: "0px 0px -24px 0px", threshold: 0});

        observer.observe(element);
        return () => {
            active = false;
            observer.disconnect();
            controls.stop();
        };
    }, [controls, delay, reducedMotion, stagger]);

    return {ref, controls, reducedMotion, revealImmediately};
};
