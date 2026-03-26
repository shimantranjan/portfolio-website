"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";

const projectsData = [
    { title: "TrustLayer Backend Matrix", description: "A secure, scalable document parsing ecosystem. Features distributed role-based access control, cryptographic verification, and lightning-fast JWT middleware.", tech: ["Node.js", "Express", "MongoDB", "Redis"], github: "https://github.com/shimantranjan", link: "https://github.com/shimantranjan", date: "2023" },
    { title: "Crop Health Inference Engine", description: "High-accuracy Convolutional Neural Networks for real-time agricultural disease detection, served via an ultra-low latency FastAPI microservice.", tech: ["Python", "PyTorch", "FastAPI"], github: "https://github.com/shimantranjan", link: "https://github.com/shimantranjan", date: "2023" },
    { title: "Rasa LLM Chatbot Core", description: "An advanced conversational interface deeply integrated with Rasa NLP. Features dynamic payload rendering and custom action servers.", tech: ["React.js", "Tailwind", "Rasa"], github: "https://github.com/shimantranjan", link: "https://github.com/shimantranjan", date: "2024" },
    { title: "Quantum Pathfinding Visualizer", description: "Interactive graph traversal mapping A*, Dijkstra, and BFS in a cinematic 3D web environment.", tech: ["Next.js", "Three.js", "Zustand"], github: "https://github.com/shimantranjan", link: "https://github.com/shimantranjan", date: "2024" }
];

const MagneticButton = ({ children }: { children: React.ReactNode }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 300, damping: 20 });
    const springY = useSpring(y, { stiffness: 300, damping: 20 });

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distance = Math.sqrt((e.clientX - centerX) ** 2 + (e.clientY - centerY) ** 2);
        if (distance < 80) {
            x.set((e.clientX - centerX) * 0.35);
            y.set((e.clientY - centerY) * 0.35);
        }
    };

    const handleMouseLeave = () => { x.set(0); y.set(0); };

    return (
        <motion.div ref={ref} style={{ x: springX, y: springY }} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="inline-block relative z-20">
            {children}
        </motion.div>
    );
};

interface ProjectType {
    title: string;
    description: string;
    tech: string[];
    github?: string;
    link?: string;
    date: string;
    featured?: boolean;
}

const ProjectCard = ({ project, index }: { project: ProjectType, index: number }) => {
    const ref = useRef(null);
    const isEven = index % 2 === 0;
    const inView = useInView(ref, { once: true, margin: "-10%" });
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setPrefersReducedMotion(mediaQuery.matches);
        const onChange = () => setPrefersReducedMotion(mediaQuery.matches);
        mediaQuery.addEventListener('change', onChange);
        return () => mediaQuery.removeEventListener('change', onChange);
    }, []);

    const variants = prefersReducedMotion ? {
        hidden: { opacity: 0, x: 0, rotateY: 0 },
        visible: { opacity: 1, x: 0, rotateY: 0, transition: { duration: 0.5 } }
    } : {
        hidden: { opacity: 0, x: isEven ? -60 : 60, rotateY: isEven ? -8 : 8 },
        visible: { opacity: 1, x: 0, rotateY: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } }
    };

    const glassCard = "backdrop-blur-xl bg-white/[0.03] border border-white/[0.07] rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-white/[0.14] hover:shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]";
    const innerGlowHover = "group-hover:shadow-[inset_0_0_60px_rgba(157,133,232,0.015)]";

    return (
        <motion.div
            ref={ref}
            variants={variants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className={`group relative flex flex-col lg:flex-row gap-8 lg:gap-12 w-full p-6 md:p-12 mb-16 md:mb-20 ${glassCard} ${innerGlowHover} overflow-hidden`}
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
        >
            {/* Giant Faded Number */}
            <div className={`absolute -top-10 ${isEven ? '-right-10' : '-left-10'} text-[120px] md:text-[200px] font-display italic text-white/[0.02] tracking-tighter leading-none pointer-events-none select-none z-0`}>
                0{index + 1}
            </div>

            {/* Left/Right Container 1: Metadata */}
            <div className={`relative z-10 w-full lg:w-1/2 flex flex-col justify-center ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                <h3 className="text-3xl md:text-5xl font-display text-white/90 mb-6 group-hover:text-[#9d85e8] transition-colors duration-500 pr-4">{project.title}</h3>
                <p className="text-white/60 font-sans leading-relaxed mb-8">{project.description}</p>

                <div className="flex flex-wrap gap-2 md:gap-3 mb-12">
                    {project.tech.map((t: string) => (
                        <span key={t} className="bg-white/[0.06] border border-white/[0.1] rounded-full px-3 md:px-4 py-1.5 text-[10px] md:text-xs font-mono text-white/80 flex items-center">
                            <span className="text-[#9d85e8] mr-1 md:mr-2 opacity-80">•</span>{t}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-6 mt-auto">
                    <MagneticButton>
                        <a href={project.github || "#"} target="_blank" rel="noreferrer" className="flex items-center justify-center pointer-events-auto px-5 py-2.5 md:px-6 md:py-3 rounded-full border border-white/[0.15] text-white/90 text-xs md:text-sm font-medium hover:bg-[#9d85e8] hover:text-black hover:border-transparent transition-all duration-300 group/btn">
                            <span className="group-hover/btn:translate-x-0.5 transition-transform duration-300">VIEW PROJECT</span>
                            <ArrowUpRight className="w-4 h-4 ml-2 group-hover/btn:rotate-45 transition-transform duration-300" />
                        </a>
                    </MagneticButton>
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white/90 transition-colors p-2 z-20 relative">
                            <Github className="w-5 h-5" />
                        </a>
                    )}
                </div>
            </div>

            {/* Left/Right Container 2: Mock Browser Window */}
            <div className={`relative z-10 w-full lg:w-1/2 aspect-[4/3] md:aspect-auto md:min-h-[400px] rounded-2xl bg-black/50 border border-white/5 overflow-hidden flex flex-col group/browser transform transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                {/* Browser top bar */}
                <div className="flex items-center px-4 py-3 bg-white/[0.02] border-b border-white/5 w-full">
                    <div className="flex gap-2">
                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-white/10" />
                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-white/10" />
                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-white/10" />
                    </div>
                </div>
                {/* Inner simulated content */}
                <div className="flex-1 w-full h-full relative p-6 md:p-8 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(157,133,232,0.04)_0%,transparent_60%)] opacity-50 transition-opacity duration-700 group-hover:opacity-100" />
                    <div className="w-full h-full rounded-xl border border-white/[0.03] bg-white/[0.01] backdrop-blur-3xl shadow-2xl relative overflow-hidden group-hover:rotate-1 transition-transform duration-700 ease-out" />
                </div>
            </div>
        </motion.div>
    );
};

export const Projects = () => {
    return (
        <section id="projects" className="py-20 px-4 md:py-40 md:px-6 max-w-6xl mx-auto border-t border-white/5 bg-[#080808]">
            <h2 className="text-5xl md:text-8xl font-display leading-[1.1] tracking-tightest mb-16 md:mb-24 text-center">
                Selected <span className="text-[#9d85e8] italic">Works</span>
            </h2>
            <div className="flex flex-col">
                {projectsData.map((project, i) => (
                    <ProjectCard key={project.title} index={i} project={project} />
                ))}
            </div>
        </section>
    );
};
