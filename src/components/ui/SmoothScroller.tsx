"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { motion, useScroll } from "framer-motion";

export const SmoothScroller = () => {
    const { scrollYProgress } = useScroll();

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.4,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        };
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-[1.5px] bg-accent z-[100] origin-left shadow-[0_0_10px_rgba(157,133,232,0.25)]"
            style={{ scaleX: scrollYProgress }}
        />
    );
};
