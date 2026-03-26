"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function MagneticButton({
    children,
    className,
    onClick,
}: {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.15, y: middleY * 0.15 });
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
        setIsHovered(false);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={reset}
            onClick={onClick}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 100, damping: 20, mass: 0.5 }}
            className={cn("cursor-pointer relative group", className)}
        >
            <div
                className={cn(
                    "absolute -inset-[2px] rounded-full bg-gradient-to-r from-primary-start to-primary-end opacity-0 blur-lg transition-opacity duration-500 will-change-transform z-0",
                    isHovered && "opacity-80"
                )}
            />
            <div
                className={cn(
                    "absolute inset-0 rounded-full bg-white/5 border border-white/20 transition-all duration-500 z-1",
                    isHovered && "bg-white/10 border-primary-start/50"
                )}
            />
            <div className="relative z-10 w-full h-full flex items-center justify-center">
                {children}
            </div>
        </motion.div>
    );
}
