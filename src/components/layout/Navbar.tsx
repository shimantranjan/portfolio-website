"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Github, Mail } from "lucide-react";

const navLinks = [
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Experience", href: "#experience", id: "experience" },
    { name: "Projects", href: "#projects", id: "projects" },
];

export const Navbar = () => {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [activeSection, setActiveSection] = useState("");

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    useEffect(() => {
        const handleScroll = () => {
            const sections = navLinks.map(link => document.getElementById(link.id));
            const scrollPosition = window.scrollY + window.innerHeight / 3;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = sections[i];
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(navLinks[i].id);
                    break;
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            variants={{
                visible: { y: 0, opacity: 1 },
                hidden: { y: "-100%", opacity: 0 }
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4 w-full overflow-hidden"
        >
            <nav className="pointer-events-auto flex items-center gap-1 sm:gap-6 px-3 py-2 sm:px-6 sm:py-3 rounded-full bg-surface/60 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] max-w-full overflow-x-auto scrollbar-hide">
                <a href="#" className="hidden sm:block text-lg font-display tracking-tight text-foreground pr-4 border-r border-white/10 shrink-0">
                    <span className="text-accent">S</span>R
                </a>

                <ul className="flex items-center gap-1 sm:gap-2">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.id;
                        return (
                            <li key={link.name} className="relative">
                                <a
                                    href={link.href}
                                    className={`relative z-10 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-300 flex items-center justify-center ${isActive ? "text-white" : "text-muted hover:text-white"
                                        }`}
                                >
                                    <span className="relative z-10">{link.name}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeNavIndicator"
                                            className="absolute inset-0 rounded-full border border-white/12 bg-white/[0.04] backdrop-blur-sm z-[-1]"
                                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        />
                                    )}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-white/10 shrink-0">
                    <a href="https://github.com/shimantranjan" target="_blank" rel="noreferrer" className="text-muted hover:text-foreground transition-colors p-2 rounded-full hover:bg-white/5">
                        <Github className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                    <a href="mailto:shimantranjan2@gmail.com" className="text-muted hover:text-foreground transition-colors p-2 rounded-full hover:bg-white/5">
                        <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                    </a>
                </div>
            </nav>
        </motion.header>
    );
};
