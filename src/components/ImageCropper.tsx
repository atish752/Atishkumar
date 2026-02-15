"use client";

import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";

type Area = { x: number; y: number; width: number; height: number };

interface ImageCropperProps {
    imageSrc: string;
    aspect: number; // 3/4 for profile, 1/1 for projects
    onCropComplete: (croppedBlob: Blob) => void;
    onCancel: () => void;
}

// Utility to create a cropped image blob from the canvas
async function getCroppedImg(imageSrc: string, pixelCrop: Area): Promise<Blob> {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.src = imageSrc;

    await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = reject;
    });

    const canvas = document.createElement("canvas");
    canvas.width = pixelCrop.width;
    canvas.height = pixelCrop.height;
    const ctx = canvas.getContext("2d");

    if (!ctx) throw new Error("Canvas context not available");

    ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
    );

    return new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => {
            if (blob) resolve(blob);
            else reject(new Error("Canvas is empty"));
        }, "image/jpeg", 0.92);
    });
}

export default function ImageCropper({ imageSrc, aspect, onCropComplete, onCancel }: ImageCropperProps) {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

    const onCropChange = useCallback((crop: { x: number; y: number }) => {
        setCrop(crop);
    }, []);

    const onZoomChange = useCallback((zoom: number) => {
        setZoom(zoom);
    }, []);

    const onCropAreaComplete = useCallback((_: Area, croppedAreaPixels: Area) => {
        setCroppedAreaPixels(croppedAreaPixels);
    }, []);

    const handleCrop = async () => {
        if (!croppedAreaPixels) return;
        try {
            const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
            onCropComplete(croppedBlob);
        } catch (error) {
            console.error("Crop error:", error);
            alert("Failed to crop image. Please try again.");
        }
    };

    const aspectLabel = aspect === 3 / 4 ? "3:4 (Profile)" : "1:1 (Square)";

    return (
        <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center">
            <div className="w-full max-w-2xl mx-auto px-4">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-white text-xl font-bold">
                        Crop Image — <span className="text-cyan-400">{aspectLabel}</span>
                    </h3>
                    <button
                        onClick={onCancel}
                        className="text-gray-400 hover:text-white text-2xl"
                    >
                        ✕
                    </button>
                </div>

                <div className="relative w-full" style={{ height: "60vh" }}>
                    <Cropper
                        image={imageSrc}
                        crop={crop}
                        zoom={zoom}
                        aspect={aspect}
                        onCropChange={onCropChange}
                        onZoomChange={onZoomChange}
                        onCropComplete={onCropAreaComplete}
                        style={{
                            containerStyle: { borderRadius: "12px" },
                        }}
                    />
                </div>

                <div className="flex items-center gap-4 mt-4">
                    <span className="text-gray-400 text-sm">Zoom:</span>
                    <input
                        type="range"
                        min={1}
                        max={3}
                        step={0.05}
                        value={zoom}
                        onChange={(e) => setZoom(parseFloat(e.target.value))}
                        className="flex-1 accent-cyan-400"
                    />
                </div>

                <div className="flex gap-4 mt-6 justify-end">
                    <button
                        onClick={onCancel}
                        className="px-6 py-2 rounded-lg border border-gray-700 text-gray-400 hover:text-white hover:border-gray-500 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleCrop}
                        className="px-6 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-bold transition-all"
                    >
                        Apply Crop
                    </button>
                </div>
            </div>
        </div>
    );
}
