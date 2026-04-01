"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Ban } from "lucide-react";
import NeonNeuralNetwork from "@/components/ui/NeonNeuralNetwork";

export default function NotFound() {
    return (
        <main className="min-h-screen bg-[#050505] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <NeonNeuralNetwork />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 flex flex-col items-center gap-6"
            >
                <div className="p-6 rounded-full bg-zinc-900/50 border border-zinc-800 backdrop-blur-xl mb-4">
                    <Ban className="w-16 h-16 text-[#00FF41] opacity-80" />
                </div>
                
                <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter">
                    404
                </h1>
                
                <h2 className="text-2xl md:text-3xl font-bold text-zinc-200 mt-2 font-sans">
                    Error en la matriz
                </h2>
                
                <p className="text-zinc-400 max-w-md mx-auto text-lg leading-relaxed font-sans mb-8">
                    La página que buscas ha sido automatizada o nunca existió. Volvamos a la base para seguir escalando.
                </p>

                <Link
                    href="/"
                    className="
                        group relative px-10 py-5 rounded-xl
                        bg-zinc-900/50 backdrop-blur-xl
                        border-[0.5px] border-zinc-800
                        text-[#00FF41] font-sans font-black text-[15px] tracking-widest
                        shadow-[0_0_14px_rgba(0,255,65,0.2)]
                        transition-all duration-300
                        hover:border-[#00FF41]
                        hover:shadow-[0_0_30px_rgba(0,255,65,0.5)]
                        hover:bg-[#00FF41]/10
                        hover:text-white
                        active:scale-95
                        overflow-hidden
                        flex items-center gap-3
                    "
                >
                    <span
                        className="
                            absolute inset-0 w-0 bg-[#00FF41]/20
                            transition-all duration-500 ease-out
                            group-hover:w-full
                        "
                    />
                    <ArrowLeft className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:-translate-x-1" />
                    <span className="relative z-10">Volver a Inicio</span>
                </Link>
            </motion.div>

            {/* Subtle glow backgrounds */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00FF41]/5 rounded-full blur-[120px] pointer-events-none" />
        </main>
    );
}
