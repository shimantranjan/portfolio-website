"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";

export interface ProjectType {
    title: string;
    description: string;
    tech: string[];
    link?: string;
    github?: string;
    date: string;
    featured?: boolean;
}

export function ProjectCard({ project, index }: { project: ProjectType; index: number }) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
    const mouseXSpring = useSpring(x, springConfig);
    const mouseYSpring = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Calculate limits: max rotation +/- 6deg
        const xPct = (mouseX / rect.width - 0.5) * 2;
        const yPct = (mouseY / rect.height - 0.5) * 2;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
                transformStyle: "preserve-3d",
                rotateX: useMotionTemplate`${mouseYSpring} * -6deg`,
                rotateY: useMotionTemplate`${mouseXSpring} * 6deg`,
            }}
            ref={ref}
            data-cursor="project"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative h-full w-full bg-surface border border-white/5 rounded-3xl p-8 transition-colors duration-500 hover:border-accent flex flex-col will-change-transform overflow-hidden"
        >
            {/* Inner Hover Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,#b8ff57_0%,transparent_70%)]" />

            {/* Simulated Image Area for Featured Projects */}
            {project.featured && (
                <div className="absolute right-0 bottom-0 w-1/2 h-2/3 bg-background rounded-tl-3xl border-t border-l border-white/5 overflow-hidden hidden md:block opacity-50 group-hover:opacity-100 transition-opacity duration-700">
                    <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_100%)] group-hover:scale-105 transition-transform duration-1000" />
                </div>
            )}

            <div style={{ transform: "translateZ(30px)" }} className="relative z-10 flex flex-col h-full pointer-events-none">
                <div className="flex justify-between items-start mb-6">
                    <div className="flex flex-col">
                        <h3 className="text-2xl md:text-3xl font-display text-foreground group-hover:text-accent transition-colors duration-300">
                            {project.title}
                        </h3>
                        <span className="text-xs font-mono text-muted mt-2 uppercase tracking-widest">{project.date}</span>
                    </div>

                    <div className="flex gap-4 pointer-events-auto">
                        {project.github && (
                            <a href={project.github} target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors p-2 bg-background border border-white/5 rounded-full hover:border-accent">
                                <Github className="w-4 h-4" />
                            </a>
                        )}
                        {project.link && (
                            <a href={project.link} target="_blank" rel="noreferrer" className="text-muted hover:text-white transition-colors p-2 bg-background border border-white/5 rounded-full hover:border-accent">
                                <ArrowUpRight className="w-4 h-4" />
                            </a>
                        )}
                    </div>
                </div>

                <p className="text-muted leading-[1.6] max-w-md font-sans mb-8 flex-grow">
                    {project.description}
                </p>

                <ul className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t) => (
                        <li key={t} className="text-xs font-mono px-3 py-1 rounded-full bg-background border border-white/5 text-muted flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent opacity-50" />
                            {t}
                        </li>
                    ))}
                </ul>
            </div>
        </motion.div>
    );
}
