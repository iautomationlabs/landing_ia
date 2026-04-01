"use client";

import { type Variants, motion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { useModal } from "@/components/modal-context";
import NeonNeuralNetwork from "@/components/ui/NeonNeuralNetwork";

// ─── Animation Variants (skill_framer_motion.md: spring stiffness:100, damping:20) ───

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function Hero() {

    return (
        // bg-black: Zebra striping effect
        <section className="relative min-h-screen w-full flex flex-col items-center justify-center pt-32 overflow-hidden bg-zinc-950 text-center px-4 dark">
            <div className="absolute inset-0 z-0">
                <NeonNeuralNetwork />
            </div>

            {/* ── Text Legibility Overlay (ui_ux_agent) ── */}
            <div
                className="absolute inset-0 pointer-events-none z-0"
                style={{
                    background: "radial-gradient(circle at center, rgba(5,5,5,0.8) 0%, rgba(5,5,5,0) 70%)"
                }}
            />

            {/* ── Content ── */}
            <motion.div
                className="relative z-10 max-w-5xl mx-auto flex flex-col items-center gap-8"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Badge — Glassmorphism (ui_ux_agent) */}
                <motion.div variants={itemVariants}>
                    <div
                        className="
              relative overflow-hidden px-5 py-2 rounded-full
              bg-zinc-800/50 backdrop-blur-md
              border-[0.5px] border-zinc-700
              text-[#00FF41] font-sans text-xs md:text-sm font-medium tracking-wide
              shadow-[0_0_12px_rgba(0,255,102,0.15)]
              transition-all duration-300
              hover:border-[#00FF41]/70
              hover:shadow-[0_0_22px_rgba(0,255,65,0.4)]\
              cursor-default select-none
            "
                    >
                        {/* Shimmer sweep */}
                        <div className="absolute inset-0 animate-shimmer pointer-events-none" />
                        <span className="relative z-10">⚡ Solo trabajamos con 5 empresas nuevas al mes</span>
                    </div>
                </motion.div>

                {/* Title */}
                <motion.h1
                    variants={itemVariants}
                    className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-white flex flex-col items-center gap-1 leading-tight px-2"
                >
                    <span>Escala con IA</span>
                    <span className="text-[#00FF41]">sin aumentar tu plantilla</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    variants={itemVariants}
                    className="text-sm md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed mt-4 mb-4 text-center px-6"
                >
                    Agentes de IA inteligentes para PYMEs que quieren ahorrar +10 horas semanales y facturar más
                </motion.p>

                {/* Buttons */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row gap-4 mt-4"
                >
                    {/* Primary CTA — Glassmorphism (ui_ux_agent) */}
                    <a
                        href="#contacto"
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
                        aria-label="Agendar consultoría"
                    >
                        {/* Neon fill sweep on hover */}
                        <span
                            className="
                absolute inset-0 w-0 bg-[#00FF41]/20
                transition-all duration-500 ease-out
                group-hover:w-full
              "
                        />
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Agendar Auditoría
                            <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </a>

                    {/* Secondary CTA */}
                    <button
                        onClick={() =>
                            document.getElementById("metodologia")?.scrollIntoView({ behavior: "smooth" })
                        }
                        className="
              px-10 py-5
              bg-transparent text-[#00FF41]
              font-sans font-black text-[15px] tracking-widest
              relative overflow-hidden group
              flex items-center gap-3
              active:scale-95
              transition-colors duration-300
              hover:text-white
            "
                        aria-label="Cómo Trabajamos"
                    >
                        <span className="relative z-10">Cómo Trabajamos</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00FF41] transition-all duration-300 group-hover:w-full" />
                        <ArrowDown className="w-5 h-5 animate-bounce relative z-10" />
                    </button>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#00FF41]/40 animate-bounce"
            >
                <ArrowDown className="w-6 h-6" />
            </motion.div>
        </section>
    );
}
