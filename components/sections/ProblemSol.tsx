"use client";

import { type Variants, type Easing, motion } from "framer-motion";
import { Clock, Copy, Database, Layers } from "lucide-react";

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

const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: (i: number) => ({
        opacity: 1,
        scale: 1,
        boxShadow: ["0px 0px 0px rgba(0,255,102,0)", "0px 0px 25px rgba(0,255,102,0.25)", "0px 0px 0px rgba(0,255,102,0)"],
        borderColor: ["rgba(255,255,255,0.1)", "rgba(0,255,102,0.5)", "rgba(255,255,255,0.1)"],
        transition: { delay: i * 0.15, duration: 0.6 }
    }),
    hover: {
        y: -10,
        transition: { duration: 0.15 }
    }
};

export default function ProblemSol() {

    return (
        <section className="dark py-20 bg-zinc-950 relative overflow-hidden transition-colors duration-300">
            {/* Subtle grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                        Tu equipo está perdiendo horas en tareas que <span className="text-[#00FF41]">la IA hace en segundos</span>
                    </h2>
                    <p className="text-base md:text-lg font-sans text-zinc-400 max-w-2xl mx-auto mb-8">
                        Cada semana sin IA son horas perdidas, clientes sin atender y dinero que dejas sobre la mesa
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
                            viewport={{ once: true, margin: "-50px" }}
                            className="p-8 rounded-2xl bg-zinc-900/50 backdrop-blur-xl border-[0.5px] border-zinc-800 hover:border-[#00FF41]/50 transition-colors duration-300 group cursor-default shadow-lg"
                        >
                            <div className="mb-6 p-4 rounded-full bg-zinc-800/50 border-[0.5px] border-zinc-700 w-fit group-hover:border-[#00FF41]/50 transition-colors shadow-sm">
                                {point.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white tracking-wide mb-2 group-hover:text-[#00FF41] transition-colors">{point.title}</h3>
                            <p className="text-sm md:text-base font-sans text-zinc-400 leading-relaxed">
                                {point.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                    className="text-center mt-12 flex flex-col items-center gap-8"
                >
                    <p className="text-2xl font-bold font-sans tracking-tight text-white">
                        Nosotros implementamos la IA. <span className="text-[#00FF41]">Tú recoges los resultados.</span>
                    </p>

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
                        <span className="relative z-10 flex items-center">
                            Optimizar mi Empresa
                        </span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
