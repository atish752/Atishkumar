"use client";

import { useEffect, useRef } from "react";

interface Star {
    x: number;
    y: number;
    radius: number;
    speed: number;
    opacity: number;
    twinkleSpeed: number;
    twinkleOffset: number;
}

export default function StarfieldBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId: number;
        let stars: Star[] = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const createStars = () => {
            stars = [];
            const count = Math.floor((canvas.width * canvas.height) / 8000); // ~150 stars on 1080p
            for (let i = 0; i < count; i++) {
                stars.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    radius: Math.random() * 1.5 + 0.3,
                    speed: Math.random() * 0.15 + 0.02,
                    opacity: Math.random() * 0.6 + 0.2,
                    twinkleSpeed: Math.random() * 0.008 + 0.003,
                    twinkleOffset: Math.random() * Math.PI * 2,
                });
            }
        };

        const draw = (time: number) => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (const star of stars) {
                // Slow upward drift
                star.y -= star.speed;
                // Tiny horizontal sway
                star.x += Math.sin(time * 0.0003 + star.twinkleOffset) * 0.05;

                // Wrap around when star goes off screen
                if (star.y < -5) {
                    star.y = canvas.height + 5;
                    star.x = Math.random() * canvas.width;
                }
                if (star.x < -5) star.x = canvas.width + 5;
                if (star.x > canvas.width + 5) star.x = -5;

                // Twinkle effect
                const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset);
                const currentOpacity = star.opacity * (0.5 + 0.5 * twinkle);

                // Draw star
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
                ctx.fill();

                // Add subtle glow for larger stars
                if (star.radius > 1) {
                    ctx.beginPath();
                    ctx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(180, 200, 255, ${currentOpacity * 0.08})`;
                    ctx.fill();
                }
            }

            animationId = requestAnimationFrame(draw);
        };

        resize();
        createStars();
        animationId = requestAnimationFrame(draw);

        window.addEventListener("resize", () => {
            resize();
            createStars();
        });

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 0,
                pointerEvents: "none",
            }}
            aria-hidden="true"
        />
    );
}
