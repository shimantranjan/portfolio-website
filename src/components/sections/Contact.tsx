"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const ContactButton = () => {
    const ref = useRef<HTMLButtonElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const [hovered, setHovered] = useState(false);

    const springX = useSpring(mouseX, { stiffness: 400, damping: 28 });
    const springY = useSpring(mouseY, { stiffness: 400, damping: 28 });

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - 35);
        mouseY.set(e.clientY - rect.top - 35);
    };

    return (
        <button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative overflow-hidden px-10 py-5 rounded-full border border-white/15 text-white font-medium tracking-wide bg-white/[0.04] backdrop-blur-sm text-base group"
        >
            {/* Glass orb follower */}
            <motion.div
                style={{
                    left: springX,
                    top: springY,
                    translateX: '-50%',
                    translateY: '-50%',
                    background: 'radial-gradient(circle, rgba(157,133,232,0.08) 0%, transparent 70%)',
                    border: '1px solid rgba(157,133,232,0.2)',
                    backdropFilter: 'blur(8px)'
                }}
                animate={{ scale: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="absolute w-[70px] h-[70px] rounded-full pointer-events-none z-0"
            />

            <span className="relative z-10 transition-colors duration-300">Start a conversation →</span>
        </button>
    );
};

const socials = [
    {
        name: 'GitHub',
        href: 'https://github.com/shimantranjan',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
        )
    },
    {
        name: 'LinkedIn',
        href: 'https://linkedin.com/in/shimantranjan',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        )
    },
    {
        name: 'Twitter',
        href: 'https://twitter.com/shimantranjan',
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        )
    }
];

export const Contact = () => {
    return (
        <section id="contact" className="min-h-screen flex flex-col items-center justify-center py-20 px-4 md:py-40 md:px-6 relative overflow-hidden bg-transparent border-t border-white/5">
            {/* Top label */}
            <span className="text-xs tracking-[0.3em] text-white/30 uppercase font-mono mb-12 relative z-10 text-center flex items-center gap-2">
                <span className="text-[#9d85e8]">•</span> Available for opportunities
            </span>

            {/* Main heading */}
            <div className="relative z-10 flex flex-col items-center select-none w-full max-w-5xl">
                <h2 className="text-center font-display italic text-[clamp(36px,8vw,96px)] text-white/90 leading-[1.1] mb-2 px-2">
                    Let&apos;s build something
                </h2>
                <h2 className="text-center font-display text-[clamp(36px,8vw,96px)] text-white/90 leading-[1.1] mb-16 px-2">
                    extraordinary.
                </h2>
            </div>

            {/* Email as a styled link */}
            <a
                href="mailto:shimantranjan2@gmail.com"
                className="group relative z-10 flex items-center justify-between gap-3 mb-16 border border-white/10 rounded-full px-5 py-3 md:px-8 md:py-4 hover:border-[#9d85e8]/40 transition-all duration-300 backdrop-blur-sm bg-white/[0.03] w-[90vw] md:w-auto"
            >
                <span className="font-mono text-white/60 text-[11px] sm:text-xs md:text-sm group-hover:text-white/90 transition-colors truncate">
                    shimantranjan2@gmail.com
                </span>
                <span className="text-[#9d85e8] group-hover:translate-x-1 transition-transform">
                    ↗
                </span>
            </a>

            {/* CTA Button — Glass Orb */}
            <div className="relative z-10">
                <a href="mailto:shimantranjan2@gmail.com">
                    <ContactButton />
                </a>
            </div>

            {/* Social links row */}
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mt-12 sm:mt-16 relative z-10">
                {socials.map(s => (
                    <a key={s.name} href={s.href} target="_blank" rel="noreferrer"
                        className="flex flex-col items-center gap-2 group cursor-none">
                        <span className="text-white/25 group-hover:text-white/70 transition-colors duration-300">
                            {s.icon}
                        </span>
                        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/20 group-hover:text-white/50 transition-colors duration-300">
                            {s.name}
                        </span>
                    </a>
                ))}
            </div>

            {/* Bottom footer line integrated into Contact section */}
            <div className="absolute bottom-6 md:bottom-10 left-0 right-0 flex flex-col md:flex-row items-center justify-between gap-4 px-6 md:px-10 text-white/15 text-[10px] md:text-xs font-mono z-10 text-center">
                <span>PORTFOLIO © {new Date().getFullYear()}</span>
                <span>DESIGNED & BUILT BY SHIMANTRANJAN</span>
            </div>
        </section>
    );
};
