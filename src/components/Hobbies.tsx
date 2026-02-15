"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hobbies() {
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        fetch("/api/content")
            .then(res => res.json())
            .then(data => setData(data.hobbies))
            .catch(err => console.error(err));
    }, []);

    if (!data) return null;

    return (
        <div className="py-32 px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    className="text-5xl md:text-7xl font-bold mb-12 text-gradient text-center"
                >
                    {data.title}
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {data.items.map((hobby: any, index: number) => (
                        <motion.div
                            key={index}
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: index * 0.2 }}
                            className="glass-panel p-8 hover:bg-white/5 transition-colors"
                        >
                            <h3 className="text-2xl font-bold text-white mb-2">{hobby.title}</h3>
                            <p className="text-cyan-400 mb-4">{hobby.subtitle}</p>
                            <blockquote className="text-gray-400 italic">
                                "{hobby.quote}"
                            </blockquote>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
