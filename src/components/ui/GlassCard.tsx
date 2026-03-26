"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    gradientHover?: boolean;
}

export const GlassCard = ({
    children,
    className,
    gradientHover = false,
    ...props
}: GlassCardProps) => {
    return (
        <motion.div
            className={cn(
                "glass rounded-2xl p-6 relative overflow-hidden group",
                gradientHover && "hover:border-primary-start/50",
                className
            )}
            {...props}
        >
            {gradientHover && (
                <div className="absolute inset-0 bg-primary-gradient opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
            )}
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
};
