"use client";

import { motion } from "framer-motion";
import ParticlesBackground from "@/components/ui/ParticlesBackground";
import { ArrowRight, ArrowDown } from "lucide-react";
import { useModal } from "@/components/modal-context";

export default function Hero() {
    const { openModal } = useModal();

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-carbon-black text-center px-4">
            {/* Background */}
            <ParticlesBackground />

            <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center gap-8">
                {/* Scarcity Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="px-4 py-1.5 rounded-full border border-neon-green/50 bg-transparent text-green-700 dark:text-neon-green text-xs md:text-sm font-medium tracking-wide shadow-[0_0_10px_rgba(0,255,136,0.2)] animate-pulse"
                >
                    ⚡ Solo trabajamos con 5 empresas nuevas al mes
                </motion.div>

                {/* Title */}
                <div className="font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-tight text-gray-900 dark:text-white flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        IA en tu negocio
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-neon-green"
                    >
                        para que escales sin límites
                    </motion.div>
                </div>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-gray-600 dark:text-white/80 text-lg md:text-xl max-w-3xl text-center font-medium"
                >
                    Agentes de IA y asistentes inteligentes para PYMEs que quieren ahorrar +10 horas semanales y facturar más.
                </motion.p>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 mt-8"
                >
                    <button
                        onClick={openModal}
                        className="group relative px-10 py-5 bg-transparent border-2 border-neon-green text-green-700 dark:text-neon-green font-black uppercase text-[15px] tracking-widest rounded-xl hover:text-black transition-colors duration-300 overflow-hidden flex items-center gap-3 active:scale-95"
                    >
                        <span className="absolute inset-0 w-0 bg-neon-green transition-all duration-300 ease-out group-hover:w-full" />
                        <span className="relative z-10 flex items-center gap-3">
                            RESERVAR MI PLAZA
                            <ArrowRight className="w-5 h-5" />
                        </span>
                    </button>

                    <button
                        onClick={() => document.getElementById('como-trabajamos')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-10 py-5 bg-transparent text-neon-green font-black uppercase text-[15px] tracking-widest relative overflow-hidden group flex items-center gap-3 active:scale-95"
                    >
                        <span className="relative z-10">VER CÓMO FUNCIONA</span>
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-green transition-all duration-300 group-hover:w-full" />
                        <ArrowDown className="w-5 h-5 animate-bounce relative z-10" />
                    </button>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-secondary-gray/50 animate-bounce"
            >
                <ArrowDown className="w-6 h-6" />
            </motion.div>
        </section>
    );
}
