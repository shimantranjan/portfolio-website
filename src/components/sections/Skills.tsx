"use client";

const skillsGroup1 = ["TypeScript", "Next.js 14", "React Native", "Tailwind CSS", "Framer Motion", "TRPC", "Java", "C++"];
const skillsGroup2 = ["Node.js", "Python", "FastAPI", "TensorFlow", "PostgreSQL", "MongoDB", "GCP", "Docker"];

export const Skills = () => {
    return (
        <section id="skills" className="py-16 px-4 md:py-32 md:px-0 overflow-hidden border-y border-white/[0.04] bg-background relative flex flex-col gap-6">

            {/* Row 1 - Left to Right */}
            <div className="relative flex w-full overflow-hidden group">
                <div className="animate-marquee whitespace-nowrap flex gap-4 min-w-full group-hover:animation-pause">
                    {[...skillsGroup1, ...skillsGroup1, ...skillsGroup1, ...skillsGroup1].map((skill, index) => (
                        <div
                            key={`r1-${index}`}
                            className="px-6 py-3 md:px-8 md:py-4 rounded-full bg-white/[0.02] border border-white/[0.08] backdrop-blur-md text-foreground/80 font-mono text-xs md:text-sm hover:border-accent hover:text-white transition-colors cursor-default"
                        >
                            <span className="text-accent mr-3 opacity-80">▹</span>{skill}
                        </div>
                    ))}
                </div>
            </div>

            {/* Row 2 - Right to Left */}
            <div className="relative flex w-full overflow-hidden group">
                <div className="animate-marquee-reverse whitespace-nowrap flex gap-4 min-w-full group-hover:animation-pause">
                    {[...skillsGroup2, ...skillsGroup2, ...skillsGroup2, ...skillsGroup2].map((skill, index) => (
                        <div
                            key={`r2-${index}`}
                            className="px-6 py-3 md:px-8 md:py-4 rounded-full bg-white/[0.02] border border-white/[0.08] backdrop-blur-md text-foreground/80 font-mono text-xs md:text-sm hover:border-accent hover:text-white transition-colors cursor-default"
                        >
                            <span className="text-accent mr-3 opacity-80">▹</span>{skill}
                        </div>
                    ))}
                </div>
            </div>

            {/* Feathering Edges */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 md:w-1/3 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/5 md:w-1/3 bg-gradient-to-l from-background to-transparent z-10" />
        </section>
    );
};
