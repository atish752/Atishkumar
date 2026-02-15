"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { GraduationCap } from "lucide-react";

export default function Education() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const [educationData, setEducationData] = useState<any[]>([]);

    useEffect(() => {
        fetch("/api/content")
            .then(res => res.json())
            .then(data => setEducationData(data.education))
            .catch(err => console.error(err));
    }, []);

    return (
        <div ref={containerRef} className="py-32 px-6 relative z-10">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-5xl md:text-7xl font-bold mb-16 text-gradient text-center block"
                >
                    Education
                </motion.h2>

                <div className="space-y-12">
                    {educationData.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel p-8 md:p-12 hover:border-cyan-500/30 transition-colors"
                        >
                            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
                                <h3 className="text-2xl md:text-3xl font-bold text-white">{item.degree}</h3>
                                <div className="text-cyan-400 font-mono text-xl">{item.year}</div>
                            </div>
                            <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
                                <p className="text-xl text-gray-300">{item.institution}</p>
                                <p className="text-gray-400">{item.grade}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
