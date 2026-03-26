"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Subtle Parallax (0.02x to 0.1x speed)
    const yBg = useTransform(scrollYProgress, [0, 1], [0, 300]);
    const opacityBg = useTransform(scrollYProgress, [0, 1], [1, 0]);

    // Mouse Tracking Spotlight
    const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // Split text into characters
    const title = "SHIMANT RANJAN";
    const characters = Array.from(title);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.04, delayChildren: 0.2 }
        }
    };

    const letterVariants = {
        hidden: { opacity: 0, y: 80, filter: "blur(12px)" },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { type: "spring" as const, stiffness: 200, damping: 25 }
        }
    };

    return (
        <section ref={containerRef} id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">

            {/* Noise Grain Overlay */}
            <div
                className="absolute inset-0 z-10 pointer-events-none mix-blend-overlay opacity-20"
                style={{ backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png")', backgroundSize: '150px' }}
            />

            {/* Mouse Spotlight */}
            <div
                className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 will-change-transform"
                style={{
                    background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.04), transparent 40%)`
                }}
            />

            {/* Deep Layer Orbs */}
            <motion.div style={{ y: yBg, opacity: opacityBg }} className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
                <div className="absolute w-[80vw] h-[80vw] max-w-[1200px] max-h-[1200px] rounded-full bg-accent/5 mix-blend-screen blur-[120px] md:blur-[160px] animate-pulse" style={{ animationDuration: '10s' }} />
                <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-accent/10 mix-blend-screen blur-[140px] md:blur-[180px]" />
            </motion.div>

            {/* Content Container */}
            <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 md:px-6 w-full max-w-7xl mx-auto">

                {/* Minimal Top Tag */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-8 md:mb-12"
                >
                    <span className="font-mono text-xs md:text-sm tracking-widest text-muted uppercase flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shadow-[0_0_10px_#9d85e8]"></span>
                        Based in India
                    </span>
                </motion.div>

                {/* Massive Typography */}
                <motion.h1
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="font-display leading-[1.05] tracking-tightest flex flex-wrap justify-center overflow-visible pb-4 whitespace-normal sm:whitespace-nowrap sm:break-keep text-[clamp(48px,12vw,120px)]"
                    style={{ fontSize: "clamp(48px, 12vw, 120px)" }}
                >
                    {characters.map((char, index) => (
                        <motion.span
                            key={index}
                            variants={letterVariants}
                            className={char === " " ? "w-[4vw] md:w-[3vw]" : "inline-block text-foreground drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]"}
                        >
                            {char}
                        </motion.span>
                    ))}
                </motion.h1>

                {/* Subtitle Reveal */}
                <motion.p
                    initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    transition={{ duration: 1.2, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
                    className="w-[90%] md:w-full max-w-xl text-[16px] md:text-xl font-sans text-muted leading-[1.6] mt-6 md:mt-10"
                >
                    Crafting intelligent applications and scalable architectures.
                    A meticulous blend of luxury design and robust backend engineering.
                </motion.p>
            </div>

            {/* Scroll Indicator Line */}
            <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 2, delay: 2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-accent/50 to-transparent origin-top z-10 hidden md:block"
            />
        </section>
    );
};
