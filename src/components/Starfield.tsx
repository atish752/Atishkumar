"use client";

import { useEffect, useRef } from "react";

export default function Starfield() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Create stars as actual DOM elements with inline styles
        const starCount = 120;
        const stars: HTMLDivElement[] = [];

        for (let i = 0; i < starCount; i++) {
            const star = document.createElement("div");
            const size = Math.random() * 2.5 + 0.5;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const duration = Math.random() * 4 + 2;
            const delay = Math.random() * 4;
            const brightness = Math.random() * 0.7 + 0.3;

            star.style.cssText = `
        position: absolute;
        left: ${x}%;
        top: ${y}%;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, ${brightness});
        border-radius: 50%;
        pointer-events: none;
        animation: starTwinkle ${duration}s ease-in-out ${delay}s infinite alternate, starDrift ${30 + Math.random() * 40}s linear ${delay}s infinite;
        box-shadow: 0 0 ${size * 2}px rgba(200, 220, 255, ${brightness * 0.3});
      `;

            stars.push(star);
            container.appendChild(star);
        }

        return () => {
            stars.forEach((s) => s.remove());
        };
    }, []);

    return (
        <>
            {/* Inject keyframes via style tag — cannot be stripped by Tailwind */}
            <style jsx global>{`
        @keyframes starTwinkle {
          0% { opacity: 0.2; transform: scale(0.8); }
          100% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes starDrift {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-60px); }
        }
      `}</style>
            <div
                ref={containerRef}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh",
                    zIndex: 0,
                    pointerEvents: "none",
                    overflow: "hidden",
                    background: "transparent",
                }}
                aria-hidden="true"
            />
        </>
    );
}
