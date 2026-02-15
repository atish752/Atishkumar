"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Hobbies from "@/components/Hobbies";
import Footer from "@/components/Footer";

export default function Home() {
    const [loading, setLoading] = useState(true);

    // Lock scroll when loading
    useEffect(() => {
        if (loading) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [loading]);

    return (
        <main className="min-h-screen text-white relative z-[1]">
            <AnimatePresence>
                {loading && <Loader onComplete={() => setLoading(false)} />}
            </AnimatePresence>

            {!loading && (
                <>
                    <Hero />
                    <About />
                    <Education />
                    <Experience />
                    <Skills />
                    <Projects />
                    <Hobbies />
                    <Footer />
                </>
            )}
        </main>
    );
}
