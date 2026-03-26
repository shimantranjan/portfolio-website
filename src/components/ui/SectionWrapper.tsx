"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1] as const
        }
    }
};

export const SectionWrapper = ({ children, className, id }: SectionWrapperProps) => {
    return (
        <motion.section
            id={id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className={cn("py-20 md:py-32 w-full max-w-7xl mx-auto px-6", className)}
        >
            {children}
        </motion.section>
    );
};

export const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => {
    return (
        <div className="mb-12 md:mb-16">
            <motion.h2
                className="text-3xl md:text-5xl font-bold mb-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <span className="text-gradient">{title}</span>
            </motion.h2>
            {subtitle && (
                <motion.p
                    className="text-surface-hover text-lg md:text-xl max-w-2xl"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {subtitle}
                </motion.p>
            )}
        </div>
    );
};
