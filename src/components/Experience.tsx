"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Briefcase } from "lucide-react";

export default function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const [experienceData, setExperienceData] = useState<any[]>([]);

    useEffect(() => {
        fetch("/api/content")
            .then(res => res.json())
            .then(data => setExperienceData(data.experience))
            .catch(err => console.error(err));
    }, []);

    return (
        <div ref={containerRef} className="py-32 px-6 relative z-10">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-5xl md:text-7xl font-bold mb-16 text-center text-gradient block"
                >
                    Experience
                </motion.h2>

                <div className="space-y-16">
                    {experienceData.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-0"
                        >
                            <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                                <div className="md:w-1/3 md:text-right">
                                    <h3 className="text-2xl font-bold text-white">{item.company}</h3>
                                    <p className="text-cyan-400 font-mono mt-2">{item.period}</p>
                                </div>
                                <div className="relative md:w-2/3 glass-panel p-8 border-l-4 border-purple-500">
                                    <h4 className="text-xl font-bold text-white mb-4">{item.role}</h4>
                                    <ul className="space-y-3 text-gray-400 list-disc list-inside">
                                        {item.desc.map((point: string, i: number) => (
                                            <li key={i}>{point}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
