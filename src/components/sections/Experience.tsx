"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const timelineData = [
    {
        year: "2024",
        role: "Android & AI/ML Intern",
        company: "Google for Developers (AICTE EduSkills)",
        description: "Engineered mobile application interfaces using Android Studio and integrated machine learning models. Collaborated directly with mentor engineers to optimize on-device inference latency.",
        tags: ["Android", "Kotlin", "TensorFlow Lite", "GCP"],
    },
    {
        year: "2023",
        role: "Full Stack Engineer",
        company: "TrustLayer (Open Source)",
        description: "Architected a secure document parsing backend. Implemented JWT authentication, role-based access control, and a scalable REST API using Node.js and Express.",
        tags: ["Node.js", "Express", "MongoDB", "JWT"],
    },
    {
        year: "2023",
        role: "Machine Learning Researcher",
        company: "Crop Health AI Suite",
        description: "Developed and trained CNN models capable of detecting plant diseases from images with 94% accuracy. Deployed the inference engine via FastAPI.",
        tags: ["Python", "PyTorch", "FastAPI", "Computer Vision"],
    }
];

export const Experience = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    // Draw the line as we scroll
    const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section ref={containerRef} id="experience" className="py-20 px-4 md:py-40 md:px-6 relative bg-background border-t border-white/5">
            <div className="max-w-4xl mx-auto relative z-10 font-sans">

                <motion.h2
                    initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-15%" }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="text-5xl md:text-7xl font-display leading-[1.1] tracking-tightest text-center mb-24"
                >
                    Experience
                </motion.h2>

                <div className="relative">
                    {/* The drawing timeline connector */}
                    <div className="absolute left-0 md:left-[120px] top-0 bottom-0 w-[1px] bg-white/5" />
                    <motion.div
                        style={{ scaleY, originY: 0 }}
                        className="absolute left-0 md:left-[120px] top-0 bottom-0 w-[1px] bg-gradient-to-b from-accent to-transparent z-10 shadow-[0_0_15px_#9d85e8]"
                    />

                    <div className="flex flex-col gap-20">
                        {timelineData.map((item, index) => (
                            <div key={index} className="relative flex flex-col md:flex-row gap-8 md:gap-16 group">

                                {/* Year aligned left */}
                                <div className="hidden md:block w-[120px] pt-1 text-right pr-12">
                                    <span className="font-mono text-muted text-sm tracking-widest">{item.year}</span>
                                </div>

                                {/* Timeline Node Point */}
                                <motion.div
                                    initial={{ scale: 0.5, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true, margin: "-20%" }}
                                    transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
                                    className="absolute left-[-4px] md:left-[116px] top-1.5 w-2 h-2 rounded-full bg-accent z-20 shadow-[0_0_10px_#9d85e8]"
                                />

                                {/* Content Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    viewport={{ once: true, margin: "-15%" }}
                                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                    className="flex-1 pl-6 md:pl-0"
                                >
                                    <h3 className="text-2xl font-display tracking-tight text-foreground mb-1">{item.role}</h3>
                                    <h4 className="text-base text-accent font-mono mb-6">{item.company} <span className="md:hidden text-muted opacity-50 ml-2">[{item.year}]</span></h4>

                                    <p className="text-muted leading-[1.6] mb-6 max-w-2xl">
                                        {item.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {item.tags.map((tag) => (
                                            <span key={tag} className="text-xs font-mono px-3 py-1 rounded-full bg-surface border border-white/5 text-muted group-hover:border-accent/30 transition-colors">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};
