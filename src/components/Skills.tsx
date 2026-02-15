"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import * as LucideIcons from "lucide-react";

export default function Skills() {
    const [skillsData, setSkillsData] = useState<any[]>([]);

    useEffect(() => {
        fetch("/api/content")
            .then(res => res.json())
            .then(data => setSkillsData(data.skills))
            .catch(err => console.error(err));
    }, []);

    const getIcon = (iconName: string) => {
        // @ts-ignore
        const Icon = LucideIcons[iconName];
        return Icon ? <Icon className="w-8 h-8 text-cyan-400 mb-4" /> : <LucideIcons.Code className="w-8 h-8 text-gray-500 mb-4" />;
    };

    return (
        <div className="py-32 px-6 relative z-10">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-bold mb-16 text-center text-gradient"
                >
                    Skills
                </motion.h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {skillsData.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
                            className="glass-panel p-6 flex flex-col items-center justify-center text-center hover:border-cyan-500/50 transition-all cursor-crosshair"
                        >
                            {getIcon(skill.icon)}
                            <h3 className="text-lg md:text-xl font-bold text-white">{skill.name}</h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
