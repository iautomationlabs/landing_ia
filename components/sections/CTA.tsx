"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useModal } from "@/components/modal-context";

export default function CTA() {
    const { openModal } = useModal();

    return (
        <section className="py-24 relative overflow-hidden bg-white dark:bg-carbon-black transition-colors duration-300">
            {/* Mesh Gradient Background */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,136,0.2),transparent_70%)]" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto rounded-3xl p-12 bg-white/50 dark:bg-gradient-to-b dark:from-white/10 dark:to-transparent border border-gray-200 dark:border-white/10 backdrop-blur-sm shadow-xl dark:shadow-none"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-display text-gray-900 dark:text-white mb-6">
                        Las empresas que escalan no hacen tareas repetitivas
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-secondary-gray mb-10 max-w-2xl mx-auto">
                        ¿Y si tu equipo tuviera 10 horas extra a la semana? Descúbrelo en 5 minutos.
                    </p>

                    <div className="flex justify-center">
                        <button
                            onClick={openModal}
                            className="group relative px-8 py-5 bg-transparent border-2 border-neon-green text-green-700 dark:text-neon-green font-black uppercase text-xl rounded-xl hover:text-black transition-colors duration-300 overflow-hidden flex items-center gap-2 active:scale-95"
                        >
                            <span className="absolute inset-0 w-0 bg-neon-green transition-all duration-300 ease-out group-hover:w-full" />
                            <span className="relative z-10 flex items-center gap-2">
                                Escalar mi negocio
                                <ArrowRight className="w-6 h-6" />
                            </span>
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
