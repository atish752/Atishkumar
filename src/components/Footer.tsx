"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="bg-black/60 backdrop-blur-md py-24 px-6 border-t border-gray-800 relative z-10">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-end gap-12">
                <div>
                    <motion.h2
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-8"
                    >
                        Thank<br /><span className="text-cyan-500">You.</span>
                    </motion.h2>
                    <p className="text-gray-400 text-xl max-w-md">
                        Feel free to reach out for collaborations or just a friendly hello.
                    </p>
                </div>

                <div className="space-y-4 text-right">
                    <div>
                        <p className="text-gray-500 text-sm uppercase tracking-widest">Email</p>
                        <a href="mailto:atishihmhajipur@gmail.com" className="text-xl text-white hover:text-cyan-400 transition-colors">
                            atishihmhajipur@gmail.com
                        </a>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm uppercase tracking-widest">Phone</p>
                        <p className="text-xl text-white">+91 9798482404</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm uppercase tracking-widest">Location</p>
                        <p className="text-xl text-white">Patna, Bihar, India</p>
                    </div>
                </div>
            </div>

            <div className="mt-24 pt-8 border-t border-gray-900 text-center text-gray-600">
                <p>&copy; 2024 Atish Kumar. All rights reserved.</p>
            </div>
        </footer>
    );
}
