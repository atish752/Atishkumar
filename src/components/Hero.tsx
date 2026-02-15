"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

    const [data, setData] = useState<any>(null);

    useEffect(() => {
        fetch("/api/content")
            .then(res => res.json())
            .then(data => setData(data.profile))
            .catch(err => console.error("Failed to load profile", err));
    }, []);

    if (!data) {
        return (
            <div ref={containerRef} className="h-[150vh] relative flex items-center justify-center">
                <div className="animate-pulse text-cyan-400">Loading Profile...</div>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="h-[150vh] relative">
            <motion.div
                style={{ opacity, scale, y }}
                className="sticky top-0 h-screen flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 px-6 overflow-hidden"
            >
                <div className="md:flex-1 w-full flex flex-col items-center md:items-end text-center md:text-right z-10">
                    <motion.h1
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.2, duration: 0.6 }}
                        className="text-6xl md:text-9xl font-black uppercase tracking-tighter font-[family-name:var(--font-outfit)] leading-none"
                    >
                        {data.name.split(" ")[0]}<br />{data.name.split(" ").slice(1).join(" ")}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5, duration: 0.6 }}
                        className="text-xl md:text-2xl text-gray-400 mt-4 max-w-md font-light"
                    >
                        {data.title}
                        <br />
                        <span className="text-sm opacity-70 mt-2 block">{data.bio}</span>
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.3, duration: 0.6 }}
                    className="md:flex-1 w-full relative max-w-sm"
                    style={{ aspectRatio: "3/4" }}
                >
                    {/* Profile Photo - 3:4 Ratio */}
                    <div className="w-full h-full bg-linear-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700 shadow-2xl flex items-center justify-center relative group">
                        {data.photoUrl ? (
                            <img
                                src={data.photoUrl}
                                alt={data.name}
                                className="w-full h-full object-cover object-top"
                            />
                        ) : (
                            <>
                                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <span className="text-gray-500 font-mono text-center px-4">{data.photoText || "User Photo Placeholder"}</span>
                            </>
                        )}
                    </div>
                </motion.div>

                {/* Decorative elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[100px] -z-10" />
            </motion.div>
        </div>
    );
}
