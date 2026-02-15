"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
    // Always start with a consistent default to avoid hydration mismatch
    const [name, setName] = useState("LOADING");

    useEffect(() => {
        // First, check localStorage for a cached name (instant)
        const cached = localStorage.getItem("portfolioName");
        if (cached) {
            setName(cached);
        }

        // Then fetch from API to get the latest name
        fetch("/api/content")
            .then(res => res.json())
            .then(data => {
                if (data.profile?.name) {
                    const upperName = data.profile.name.toUpperCase();
                    setName(upperName);
                    localStorage.setItem("portfolioName", upperName);
                }
            })
            .catch(err => console.error("Failed to load name for loader", err));
    }, []);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-white text-black"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 1.2, ease: "easeInOut" }}
            onAnimationComplete={onComplete}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-4xl md:text-6xl font-bold tracking-tighter uppercase"
            >
                {name}
            </motion.div>
        </motion.div>
    );
}
