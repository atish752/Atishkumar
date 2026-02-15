"use client";

export default function BackgroundVideo() {
    return (
        <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden pointer-events-none">
            {/* Fallback background color if video doesn't load */}
            <div className="absolute inset-0 bg-black/80 z-[-1]" />

            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-50"
            >
                {/* User needs to place the video file in public/video-bg.mp4 */}
                <source src="/video-bg.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-black/60" />
        </div>
    );
}
