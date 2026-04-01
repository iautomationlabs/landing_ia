"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, FileText, Users, Rocket } from "lucide-react";

const steps = [
    {
        icon: <ClipboardCheck className="w-8 h-8 text-zinc-950" />,
        title: "Diagnóstico",
        description: "Auditoría profunda para detectar cuellos de botella e ineficiencias.",
        number: "01",
    },
    {
        icon: <FileText className="w-8 h-8 text-zinc-950" />,
        title: "Hoja de ruta",
        description: "Diseño de arquitectura tecnológica y un plan de acción a medida.",
        number: "02",
    },
    {
        icon: <Users className="w-8 h-8 text-zinc-950" />,
        title: "Propuesta",
        description: "Presentación de la solución con análisis de viabilidad y ROI claro.",
        number: "03",
    },
    {
        icon: <Rocket className="w-8 h-8 text-zinc-950" />,
        title: "Implementación",
        description: "Despliegue llave en mano sin interrumpir la operativa de tu equipo.",
        number: "04",
    },
];

export default function Process() {

    return (
        <section id="metodologia" className="dark relative py-24 bg-zinc-950 overflow-hidden transition-colors duration-300">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-green/20 to-transparent" />

            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
                        Cómo integramos la IA <span className="bg-gradient-to-r from-[#00FF41] to-[#00E5FF] text-transparent bg-clip-text">en tu empresa</span>
                    </h2>
                    <p className="text-sm md:text-lg font-sans text-zinc-400 max-w-2xl mx-auto">Nuestro método en 4 pasos para liberar tu potencial</p>
                </motion.div>

                {/* Main Card Container (Orchestrator feedback) */}
                <div className="relative max-w-6xl mx-auto p-6 md:p-16 rounded-[24px] md:rounded-[40px] bg-zinc-900/50 backdrop-blur-xl border-[0.5px] border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                    <div className="relative">
                        {/* Connector Line (Desktop) */}
                        <div className="hidden md:block absolute top-[28px] left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-[#00FF41]/40 to-[#00E5FF]/40 z-0" />

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 relative z-10">
                            {steps.map((step, index) => {
                                const isEven = index % 2 === 1;
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ 
                                            opacity: 0, 
                                            x: typeof window !== 'undefined' && window.innerWidth < 768 
                                                ? (isEven ? 50 : -50) 
                                                : 0,
                                            y: typeof window !== 'undefined' && window.innerWidth >= 768 ? 20 : 0,
                                            scale: typeof window !== 'undefined' && window.innerWidth >= 768 ? 0.95 : 1
                                        }}
                                        whileInView={{
                                            opacity: 1,
                                            x: 0,
                                            y: 0,
                                            scale: 1,
                                            filter: ["drop-shadow(0 0 0px rgba(0,255,65,0))", "drop-shadow(0 0 20px rgba(0,255,65,0.4))", "drop-shadow(0 0 0px rgba(0,255,65,0))"]
                                        }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ 
                                            type: "spring",
                                            stiffness: 100,
                                            damping: 20,
                                            delay: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : index * 0.15,
                                            duration: 0.8 
                                        }}
                                        className="flex flex-col items-center text-center group"
                                    >
                                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#00FF41] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,255,65,0.3)] group-hover:scale-110 transition-transform duration-300 relative z-10">
                                            <div className="scale-75 md:scale-100">
                                                {step.icon}
                                            </div>
                                            <div className="absolute -top-2 -right-2 md:-top-3 md:-right-3 bg-zinc-900 text-[#00FF41] font-black text-[10px] md:text-xs py-1 px-2 rounded-full border border-[#00FF41]">
                                                {step.number}
                                            </div>
                                        </div>

                                        <div className="flex-1 flex flex-col">
                                            <h3 className="text-lg md:text-xl font-semibold text-white tracking-wide mb-2">{step.title}</h3>
                                            <p className="text-xs md:text-base font-sans text-zinc-400 leading-relaxed max-w-[280px] md:max-w-[200px] min-h-0 md:min-h-[80px]">{step.description}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="mt-16 flex justify-center">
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
                    >
                        {/* Neon fill sweep on hover */}
                        <span
                            className="
                absolute inset-0 w-0 bg-[#00FF66]/20
                transition-all duration-500 ease-out
                group-hover:w-full
              "
                        />
                        <span className="relative z-10 flex items-center gap-3">
                            Reservar Llamada Estratégica
                        </span>
                    </a>
                </div>
            </div>
        </section>
    );
}
