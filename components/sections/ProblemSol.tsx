"use client";

import { motion } from "framer-motion";
import { Clock, Copy, Database, Layers, ArrowRight } from "lucide-react";
import { useModal } from "@/components/modal-context";

const painPoints = [
    {
        icon: <Clock className="w-8 h-8 text-neon-green" />,
        title: "Horas perdidas cada día",
        description: "Tu equipo repite las mismas tareas una y otra vez mientras el negocio espera.",
    },
    {
        icon: <Copy className="w-8 h-8 text-neon-green" />,
        title: "Errores que te cuestan clientes",
        description: "Copiar datos a mano genera fallos. Cada error es un cliente que no vuelve.",
    },
    {
        icon: <Database className="w-8 h-8 text-neon-green" />,
        title: "Ventas que se escapan",
        description: "Sin un sistema claro, los leads se enfrían y tu competencia los cierra.",
    },
    {
        icon: <Layers className="w-8 h-8 text-neon-green" />,
        title: "Competencia que te adelanta",
        description: "Mientras tú haces todo manual, otros ya usan IA para escalar más rápido.",
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.6 }
    }),
    hover: {
        y: -10,
        transition: { duration: 0.15 }
    }
};

export default function ProblemSol() {
    const { openModal } = useModal();

    return (
        <section className="py-20 bg-gray-50 dark:bg-carbon-black relative overflow-hidden transition-colors duration-300">
            {/* Subtle grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-display text-gray-900 dark:text-white mb-6">
                        ¿Cuántas horas ha perdido tu equipo esta semana en tareas que <span className="text-neon-green">la IA puede hacer?</span>
                    </h2>
                    <p className="text-xl text-[#4b5563] dark:text-secondary-gray max-w-2xl mx-auto mb-8">
                        Cada semana sin IA son horas perdidas, clientes sin atender y dinero que dejas sobre la mesa.
                    </p>
                    <p className="text-sm md:text-base text-gray-800 dark:text-gray-300 font-medium max-w-3xl mx-auto bg-white/50 dark:bg-white/5 py-2 px-4 rounded-full backdrop-blur-sm border border-gray-200 dark:border-white/10">
                        ⚠️ El 73% de las PYMEs pierden más de 15 horas semanales en tareas que la IA puede automatizar
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {painPoints.map((point, index) => (
                        <motion.div
                            key={index}
                            custom={index}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            whileHover="hover"
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-neon-green/50 hover:bg-white dark:hover:bg-white/10 transition-colors duration-300 group cursor-default shadow-lg dark:shadow-none"
                        >
                            <div className="mb-6 p-4 rounded-full bg-white dark:bg-carbon-black border border-gray-200 dark:border-white/10 w-fit group-hover:border-neon-green/50 transition-colors shadow-sm dark:shadow-none">
                                {point.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-neon-green transition-colors">{point.title}</h3>
                            <p className="text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">
                                {point.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-center mt-12 flex flex-col items-center gap-8"
                >
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        Nosotros implementamos la IA. <span className="text-neon-green">Tú recoges los resultados.</span>
                    </p>

                    <button
                        onClick={openModal}
                        className="group relative px-10 py-5 bg-transparent border-2 border-neon-green text-green-700 dark:text-neon-green font-black uppercase text-[15px] tracking-widest rounded-xl hover:text-black transition-colors duration-300 overflow-hidden flex items-center gap-3 active:scale-95"
                    >
                        <span className="absolute inset-0 w-0 bg-neon-green transition-all duration-300 ease-out group-hover:w-full" />
                        <span className="relative z-10 flex items-center gap-3">
                            QUIERO MI ANÁLISIS GRATUITO
                            <ArrowRight className="w-5 h-5" />
                        </span>
                    </button>
                </motion.div>
            </div>
        </section>
    );
}
