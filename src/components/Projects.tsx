"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function Projects() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

    const [projectsData, setProjectsData] = useState<any[]>([]);

    useEffect(() => {
        fetch("/api/content")
            .then(res => res.json())
            .then(data => setProjectsData(data.projects))
            .catch(err => console.error(err));
    }, []);

    return (
        <div ref={containerRef} className="h-[300vh] relative z-10">
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
                <div className="max-w-6xl mx-auto px-6 mb-12 w-full">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold text-gradient text-center"
                    >
                        Projects
                    </motion.h2>
                </div>

                <motion.div
                    style={{ x }}
                    className="flex gap-8 px-6 w-max"
                >
                    {projectsData.map((project, index) => (
                        <div
                            key={index}
                            className="w-[400px] h-[500px] glass-panel rounded-2xl overflow-hidden relative group shrink-0"
                        >
                            <div className="absolute inset-0 bg-gray-800 group-hover:scale-105 transition-transform duration-700">
                                {/* Project Image - 1:1 display */}
                                {project.photoUrl ? (
                                    <img
                                        src={project.photoUrl}
                                        alt={project.title}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-linear-to-b from-transparent to-black/80">
                                        <span className="text-gray-600 text-lg">Project Preview</span>
                                    </div>
                                )}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent p-8 flex flex-col justify-end">
                                <span className="text-cyan-400 font-mono text-sm mb-2">{project.category}</span>
                                <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-gray-300">{project.description}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
