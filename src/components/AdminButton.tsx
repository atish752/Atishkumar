"use client";

import Link from "next/link";
import { Settings } from "lucide-react";

export default function AdminButton() {
    return (
        <Link href="/admin/login" className="fixed bottom-6 left-6 z-50 group">
            <div className="p-3 bg-black/30 backdrop-blur-md rounded-full border border-gray-800 hover:border-cyan-500/50 transition-colors shadow-2xl">
                <Settings className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 transition-colors" />
            </div>
        </Link>
    );
}
