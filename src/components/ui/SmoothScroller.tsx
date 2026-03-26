"use client";

import { ReactLenis } from "@studio-freight/react-lenis";
import { motion, useScroll } from "framer-motion";
import { useEffect, useRef } from "react";

export const SmoothScroller = ({ children }: { children: React.ReactNode }) => {
    const { scrollYProgress } = useScroll();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lenisRef = useRef<any>(null);

    useEffect(() => {
        function update(time: number) {
            lenisRef.current?.lenis?.raf(time);
        }
        requestAnimationFrame(update);
    }, []);

    return (
        <ReactLenis
            ref={lenisRef}
            root
            options={{
                lerp: 0.08,
                duration: 1.4,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
            }}
        >
            <motion.div
                className="fixed top-0 left-0 right-0 h-[1.5px] bg-accent z-[100] origin-left shadow-[0_0_10px_rgba(157,133,232,0.25)]"
                style={{ scaleX: scrollYProgress }}
            />
            {children}
        </ReactLenis>
    );
};
