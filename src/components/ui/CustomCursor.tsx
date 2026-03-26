"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CustomCursor = () => {
    const [hoverState, setHoverState] = useState<"default" | "link" | "project">("default");
    const [isTouchDevice, setIsTouchDevice] = useState(true);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Real-time dot (no lag)
    const dotX = cursorX;
    const dotY = cursorY;

    // Trailing Orb (lerp 0.12 approx via spring)
    const orbConfig = { damping: 25, stiffness: 150, mass: 0.5 };
    const orbX = useSpring(cursorX, orbConfig);
    const orbY = useSpring(cursorY, orbConfig);

    useEffect(() => {
        setIsTouchDevice(window.matchMedia("(hover: none)").matches);

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;

            if (target.closest("[data-cursor='project']")) {
                setHoverState("project");
            } else if (
                window.getComputedStyle(target).cursor === "pointer" ||
                target.tagName.toLowerCase() === "a" ||
                target.tagName.toLowerCase() === "button" ||
                target.closest("a") ||
                target.closest("button")
            ) {
                setHoverState("link");
            } else {
                setHoverState("default");
            }
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, [cursorX, cursorY]);

    if (isTouchDevice) return null;

    return (
        <>
            {/* 2. Trailing Orb */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[100] will-change-transform flex items-center justify-center font-mono text-[10px] font-bold tracking-wider"
                style={{
                    x: orbX,
                    y: orbY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    width: hoverState === "project" ? 80 : hoverState === "link" ? 60 : 40,
                    height: hoverState === "project" ? 80 : hoverState === "link" ? 60 : 40,
                    backgroundColor: hoverState === "project" ? "#9d85e8" : hoverState === "link" ? "#f0f0f0" : "rgba(157, 133, 232, 0.07)",
                    color: hoverState === "project" ? "#080808" : "transparent",
                    mixBlendMode: hoverState === "link" ? "difference" : "normal",
                    filter: hoverState === "default" ? "blur(8px)" : "blur(0px)",
                }}
                transition={{ type: "tween", ease: "backOut", duration: 0.3 }}
                initial={false}
            >
                <motion.span
                    animate={{ opacity: hoverState === "project" ? 1 : 0 }}
                    className="whitespace-nowrap"
                >
                    VIEW →
                </motion.span>
            </motion.div>

            {/* 1. Exact Dot */}
            <motion.div
                className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[110] will-change-transform"
                style={{
                    x: dotX,
                    y: dotY,
                    translateX: "-50%",
                    translateY: "-50%",
                }}
                animate={{
                    opacity: hoverState === "default" ? 1 : 0,
                    scale: hoverState === "default" ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
            />
        </>
    );
};
