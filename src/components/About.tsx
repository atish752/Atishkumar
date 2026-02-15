"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const textOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
    const y = useTransform(scrollYProgress, [0.2, 0.5], [50, 0]);

    const [data, setData] = useState<any>(null);

    useEffect(() => {
        fetch("/api/content")
            .then(res => res.json())
            .then(data => setData(data.about))
            .catch(err => console.error(err));
    }, []);

    if (!data) {
        return (
            <div ref={containerRef} className="h-[150vh] relative z-10 flex items-center justify-center">
                <div className="animate-pulse text-cyan-400">Loading Vision...</div>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="h-[150vh] relative z-10">
            <motion.div
                className="sticky top-0 h-screen flex flex-col items-center justify-center p-8 bg-transparent"
            >
                <div className="max-w-4xl text-center">
                    <motion.h2
                        style={{ opacity: textOpacity, y }}
                        className="text-5xl md:text-7xl font-bold mb-8 text-gradient text-center"
                    >
                        {data.title}
                    </motion.h2>
                    <motion.p
                        style={{ opacity: textOpacity, y }}
                        className="text-xl md:text-3xl font-light leading-relaxed text-gray-300"
                    >
                        {/* We can use dangerouslySetInnerHTML if we trust the admin input, 
                            but for now let's just render the text. 
                            If the user wants bold text, they can put HTML tags in the JSON and we can parse it 
                            or we can just render it as string for safety first. 
                            Let's just render it as is. */}
                        {data.description}
                    </motion.p>
                </div>
            </motion.div>
        </div>
    );
}
