import {HTMLMotionProps, motion} from "framer-motion";
import {useScrollReveal} from "../hooks/useScrollReveal";

type ScrollRevealProps = Omit<HTMLMotionProps<"div">, "initial" | "animate" | "onFocusCapture"> & {
    delay?: number;
    stagger?: number;
};

export const ScrollReveal = ({delay = 0, stagger = 0, layout, exit, ...props}: ScrollRevealProps) => {
    const {ref, controls, reducedMotion, revealImmediately} = useScrollReveal(delay, stagger);

    return (
        <motion.div
            {...props}
            ref={ref}
            initial={false}
            animate={controls}
            layout={reducedMotion ? false : layout}
            exit={reducedMotion ? undefined : exit}
            onFocusCapture={revealImmediately}
        />
    );
};
