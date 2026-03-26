"use client";

import { motion } from "framer-motion";

export const About = () => {
    return (
        <section id="about" className="py-20 px-4 md:py-32 md:px-6 relative bg-background border-t border-white/5">
            <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center gap-10 md:gap-24">

                {/* Asymmetric Left Portrait Placeholder */}
                <motion.div
                    initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-15%" }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full max-w-[280px] md:max-w-none md:w-5/12 aspect-[3/4] relative rounded-2xl overflow-hidden bg-surface border border-white/5 shadow-2xl group mx-auto md:mx-0"
                >
                    {/* Inner glowing aesthetic abstract replacing a flat image */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(157,133,232,0.05),transparent_50%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.03),transparent_50%)] group-hover:opacity-100 opacity-50 transition-opacity duration-700" />
                    <div className="absolute inset-0 backdrop-blur-[60px]" />

                    {/* Accent crosshairs / markers */}
                    <div className="absolute top-6 left-6 w-3 h-3 border-t border-l border-accent opacity-50" />
                    <div className="absolute bottom-6 right-6 w-3 h-3 border-b border-r border-accent opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center font-mono text-muted text-xs tracking-widest uppercase">
                        Portrait Frame
                    </div>
                </motion.div>

                {/* Right Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-15%" }}
                    transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full md:w-7/12 flex flex-col gap-8"
                >
                    <h2 className="text-4xl md:text-6xl font-display leading-[1.1] tracking-tightest">
                        Bridging the gap between <span className="text-accent italic">complex algorithms</span> and beautiful human experiences.
                    </h2>

                    <div className="flex flex-col gap-6 text-muted text-lg leading-[1.6] font-sans">
                        <p>
                            With hands-on experience as an Android and AI/ML Intern at Google for Developers (AICTE EduSkills),
                            I approach engineering with a craftsman&apos;s eye. I don&apos;t just write code; I design intelligent systems
                            that are as robust under the hood as they are striking on the surface.
                        </p>
                        <p>
                            Whether training Convolutional Neural Networks for real-world computer vision tasks or engineering
                            low-latency microservices in Node.js and FastAPI, my focus remains singular: building high-performance
                            architectures that solve difficult problems with elegance.
                        </p>
                    </div>

                    <div className="flex items-center gap-12 mt-4 pt-8 border-t border-white/5">
                        <div className="flex flex-col">
                            <span className="text-3xl font-display text-accent">5+</span>
                            <span className="text-sm font-mono text-muted uppercase tracking-widest mt-1">Projects Launched</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-3xl font-display text-accent">100%</span>
                            <span className="text-sm font-mono text-muted uppercase tracking-widest mt-1">Obsession</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
