"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LiveBackground() {
    const [stars, setStars] = useState<Array<{
        width: string;
        height: string;
        top: string;
        left: string;
        opacity: number;
        duration: number;
        delay: number;
    }>>([]);

    useEffect(() => {
        const newStars = [...Array(20)].map(() => ({
            width: Math.random() * 3 + 1 + "px",
            height: Math.random() * 3 + 1 + "px",
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
            opacity: Math.random() * 0.5 + 0.3,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2,
        }));
        setStars(newStars);
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden pointer-events-none bg-[#050505]">
            {/* 
        Image Layer with continuous movement 
        User provided image (stars/galaxy) should be placed in public/bg-live.jpg
      */}
            <motion.div
                className="absolute -inset-[50%] w-[200%] h-[200%] opacity-80"
                style={{
                    backgroundImage: "url('/bg-live.jpg.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
                animate={{
                    x: ["-5%", "5%", "-5%"],
                    y: ["-5%", "5%", "-5%"],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* 
        Particle overlay to enhance "liveness" 
        Creating random stars/particles that twinkle
      */}
            <div className="absolute inset-0">
                {stars.map((star, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-white rounded-full"
                        style={{
                            width: star.width,
                            height: star.height,
                            top: star.top,
                            left: star.left,
                            opacity: star.opacity,
                        }}
                        animate={{
                            opacity: [0.3, 1, 0.3],
                            scale: [1, 1.5, 1],
                        }}
                        transition={{
                            duration: star.duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: star.delay,
                        }}
                    />
                ))}
            </div>

            {/* Dark overlay for readability - reduced opacity */}
            <div className="absolute inset-0 bg-black/20" />
        </div>
    );
}
