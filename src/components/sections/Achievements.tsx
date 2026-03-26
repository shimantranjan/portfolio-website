"use client";

import { motion } from "framer-motion";
import { Trophy, Code, Cloud, Award, Target } from "lucide-react";
import { SectionWrapper, SectionHeader } from "../ui/SectionWrapper";

const achievements = [
    {
        icon: <Code className="w-6 h-6 text-primary-start" />,
        title: "550+ DSA Problems Solved",
        description: "Maintained a 150+ day coding streak demonstrating strong consistency across competitive programming platforms.",
    },
    {
        icon: <Trophy className="w-6 h-6 text-accent" />,
        title: "SIH 2025 Qualifier",
        description: "Qualified Smart India Hackathon 2025 with CyberQuest, a gamified cybersecurity learning platform.",
    },
    {
        icon: <Cloud className="w-6 h-6 text-primary-end" />,
        title: "GCP Expert",
        description: "Completed 27 Google Cloud Skill Boost courses (53 topics), earning 30+ points across cloud and AI domains.",
    },
    {
        icon: <Target className="w-6 h-6 text-white" />,
        title: "HackFest 2.0 Participant",
        description: "Participated in GDG Cloud New Delhi HackFest 2.0, gaining exposure to real-world cloud and development challenges.",
    },
    {
        icon: <Award className="w-6 h-6 text-foreground/80" />,
        title: "Competitive Problem Solver",
        description: "Actively participated in Flipkart Grid, Adobe Hackathon, and Samsung AI Challenge, strengthening problem-solving skills.",
    },
];

export const Achievements = () => {
    return (
        <SectionWrapper id="achievements" className="py-32">
            <SectionHeader
                title="Milestones"
                subtitle="Key achievements and competitive programming records."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
                {achievements.map((item, index) => (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        className="group relative p-8 rounded-2xl bg-surface border border-white/5 hover:bg-surface-hover hover:border-white/10 transition-colors overflow-hidden flex flex-col h-full"
                    >
                        {/* Subtle premium glow on hover */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-start/5 rounded-full filter blur-[50px] group-hover:bg-primary-start/20 transition-colors duration-500 pointer-events-none" />

                        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-foreground group-hover:scale-110 transition-transform duration-500">
                            {item.icon}
                        </div>

                        <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>

                        <p className="text-foreground/60 leading-relaxed text-sm flex-grow">
                            {item.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
};
