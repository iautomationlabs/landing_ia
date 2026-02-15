"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, FileText, Users, Rocket } from "lucide-react";

const steps = [
    {
        icon: <ClipboardCheck className="w-8 h-8 text-carbon-black" />,
        title: "Cuestionario",
        description: "5 minutos para entender tu negocio.",
        number: "01",
    },
    {
        icon: <FileText className="w-8 h-8 text-carbon-black" />,
        title: "Blueprint",
        description: "Recibes un plan personalizado gratis.",
        number: "02",
    },
    {
        icon: <Users className="w-8 h-8 text-carbon-black" />,
        title: "Propuesta",
        description: "Revisamos juntos la estrategia.",
        number: "03",
    },
    {
        icon: <Rocket className="w-8 h-8 text-carbon-black" />,
        title: "Implementación",
        description: "Ponemos todo en marcha.",
        number: "04",
    },
];

export default function Process() {
    return (
        <section id="como-trabajamos" className="py-20 bg-gray-50 dark:bg-carbon-black relative overflow-hidden transition-colors duration-300">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-green/20 to-transparent" />

            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white mb-6">
                        Cómo trabajamos
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-secondary-gray">Simplicidad y claridad en cada paso.</p>
                </motion.div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 dark:bg-secondary-gray/20 -translate-y-1/2 z-0" />

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.6 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-16 h-16 rounded-full bg-neon-green flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,255,136,0.3)] group-hover:scale-110 transition-transform duration-300 relative z-10">
                                    {step.icon}
                                    <div className="absolute -top-3 -right-3 bg-tertiary-gray text-neon-green font-bold text-xs py-1 px-2 rounded-full border border-neon-green">
                                        {step.number}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                                <p className="text-gray-600 dark:text-secondary-gray max-w-[200px]">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
