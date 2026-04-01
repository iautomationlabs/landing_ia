"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Bot, Workflow, Lightbulb, ArrowRight, User, MessageSquare, PhoneCall, Calendar, Database, Search, Settings, Brain, Route, CheckSquare, FileText, Cpu, Mail, Server, Zap, Check, Monitor, LayoutDashboard, Fingerprint, Network, BrainCircuit, GitMerge, Send, Rocket, CheckCircle2, FolderInput, Scan, DatabaseZap, Activity } from "lucide-react";
import { MouseEvent, ReactNode } from "react";

const services = [
    {
        icon: <Bot className="w-12 h-12 text-zinc-950" />,
        title: "Agentes de IA",
        description: "Asistentes que trabajan 24/7 sin descanso. Atienden clientes, cualifican leads y cierran citas mientras tú duermes.",
        // 1. Tarjeta: Agentes de IA (Flujo de Mensajes)
        visual: (
            <div className="relative w-full h-40 flex items-center justify-between px-8 mt-4">
                {/* Connecting Line */}
                <div className="absolute left-10 right-10 top-1/2 h-[2px] bg-zinc-800 -z-10" />

                {/* Node 1: Origin */}
                <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg">
                    <User className="w-6 h-6 text-zinc-600" />
                </div>

                {/* Node 2: Processing Center */}
                <motion.div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg"
                    animate={{
                        boxShadow: ["0 0 0px rgba(0,255,65,0)", "0 0 0px rgba(0,255,65,0)", "0 0 20px rgba(0,229,255,0.6)", "0 0 0px rgba(0,255,65,0)", "0 0 0px rgba(0,255,65,0)"],
                        borderColor: ["rgb(39,39,42)", "rgb(39,39,42)", "rgba(0,229,255,0.5)", "rgb(39,39,42)", "rgb(39,39,42)"]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] }}
                >
                    <Bot className="w-7 h-7 text-zinc-500" />
                </motion.div>

                {/* Node 3: Destination */}
                <motion.div
                    className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg"
                    animate={{
                        boxShadow: ["0 0 0px rgba(0,255,65,0)", "0 0 0px rgba(0,255,65,0)", "0 0 15px rgba(0,255,65,0.4)", "0 0 0px rgba(0,255,65,0)"],
                        borderColor: ["rgb(39,39,42)", "rgb(39,39,42)", "rgba(0,255,65,0.4)", "rgb(39,39,42)"]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.75, 0.9, 1] }}
                >
                    <motion.div
                        animate={{ color: ["#52525b", "#52525b", "#00FF41", "#52525b"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.75, 0.9, 1] }}
                    >
                        <CheckCircle2 className="w-6 h-6" />
                    </motion.div>
                </motion.div>

                {/* ALONE PROTAGONIST: Moving Data Packet */}
                <motion.div
                    className="absolute z-20 top-1/2 -translate-y-1/2 flex items-center justify-center"
                    animate={{ left: ["0%", "50%", "50%", "100%", "100%"], opacity: [0, 1, 1, 1, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.75, 0.9, 1] }}
                    style={{ x: "-50%" }}
                >
                    <div className="bg-zinc-900 border border-[#00E5FF] rounded-full p-1.5 shadow-[0_0_15px_#00E5FF]">
                        <MessageSquare className="w-4 h-4 text-[#00E5FF]" />
                    </div>
                </motion.div>
            </div>
        ),
        color: "bg-[#00FF41]",
    },
    {
        icon: <Workflow className="w-12 h-12 text-zinc-950" />,
        title: "Automatizaciones",
        description: "Eliminamos el trabajo manual que te roba tiempo. Conectamos tus herramientas para que todo fluya solo.",
        // 2. Tarjeta: Automatizaciones (Flujo de Datos OCR)
        visual: (
            <div className="relative w-full h-40 flex items-center justify-between px-8 mt-4">
                {/* Connecting Line */}
                <div className="absolute left-10 right-10 top-1/2 h-[2px] bg-zinc-800 -z-10" />

                {/* Node 1: Origin */}
                <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg">
                    <FolderInput className="w-6 h-6 text-zinc-600" />
                </div>

                {/* Node 2: Processing Center */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg overflow-hidden">
                    <Scan className="w-7 h-7 text-zinc-500 relative z-10" />
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00E5FF]/40 to-transparent z-20"
                        animate={{ top: ["-100%", "-100%", "100%", "100%", "-100%"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear", times: [0, 0.25, 0.75, 1, 1] }}
                    />
                </div>

                {/* Node 3: Destination */}
                <motion.div
                    className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg"
                    animate={{
                        boxShadow: ["0 0 0px rgba(0,255,65,0)", "0 0 0px rgba(0,255,65,0)", "0 0 20px rgba(0,255,65,0.6)", "0 0 0px rgba(0,255,65,0)"],
                        borderColor: ["rgb(39,39,42)", "rgb(39,39,42)", "rgba(0,255,65,0.5)", "rgb(39,39,42)"]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.75, 0.9, 1] }}
                >
                    <motion.div
                        animate={{ color: ["#52525b", "#52525b", "#00FF41", "#52525b"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.75, 0.9, 1] }}
                    >
                        <DatabaseZap className="w-6 h-6" />
                    </motion.div>
                </motion.div>

                {/* ALONE PROTAGONIST: Moving Data Packet */}
                <motion.div
                    className="absolute z-20 top-1/2 -translate-y-1/2 flex items-center justify-center"
                    animate={{ left: ["0%", "50%", "50%", "100%", "100%"], opacity: [0, 1, 1, 1, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.75, 0.9, 1] }}
                    style={{ x: "-50%" }}
                >
                    <div className="bg-zinc-900 border border-[#00E5FF] rounded-full p-1.5 shadow-[0_0_15px_#00E5FF]">
                        <FileText className="w-4 h-4 text-[#00E5FF]" />
                    </div>
                </motion.div>
            </div>
        ),
        color: "bg-[#00FF41]",
    },
    {
        icon: <Lightbulb className="w-12 h-12 text-zinc-950" />,
        title: "Consultoría Estratégica",
        description: "Auditamos tus procesos actuales y diseñamos una hoja de ruta tecnológica a la medida de tu empresa.",
        // 3. Tarjeta: Consultoría (Flujo de Optimización)
        visual: (
            <div className="relative w-full h-40 flex items-center justify-between px-8 mt-4">
                {/* Connecting Line */}
                <div className="absolute left-10 right-10 top-1/2 h-[2px] bg-zinc-800 -z-10" />

                {/* Node 1: Origin */}
                <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg">
                    <Activity className="w-6 h-6 text-zinc-600" />
                </div>

                {/* Node 2: Processing Center */}
                <motion.div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-14 h-14 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg"
                    animate={{ rotate: [0, 0, 180, 180, 0], boxShadow: ["0 0 0px rgba(0,255,65,0)", "0 0 0px rgba(0,255,65,0)", "0 0 20px rgba(0,229,255,0.6)", "0 0 0px rgba(0,255,65,0)", "0 0 0px rgba(0,255,65,0)"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.5, 0.75, 1] }}
                >
                    <BrainCircuit className="w-7 h-7 text-zinc-500" />
                </motion.div>

                {/* Node 3: Destination */}
                <motion.div
                    className="relative z-10 flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 shadow-lg"
                    animate={{
                        boxShadow: ["0 0 0px rgba(0,255,65,0)", "0 0 0px rgba(0,255,65,0)", "0 0 20px rgba(0,255,65,0.6)", "0 0 0px rgba(0,255,65,0)"],
                        borderColor: ["rgb(39,39,42)", "rgb(39,39,42)", "rgba(0,255,65,0.5)", "rgb(39,39,42)"]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.75, 0.9, 1] }}
                >
                    <motion.div
                        animate={{ color: ["#52525b", "#52525b", "#00FF41", "#52525b"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.75, 0.9, 1] }}
                    >
                        <Zap className="w-6 h-6" />
                    </motion.div>
                </motion.div>

                {/* ALONE PROTAGONIST: Moving Data Packet */}
                <motion.div
                    className="absolute z-20 top-1/2 -translate-y-1/2 flex items-center justify-center"
                    animate={{ left: ["0%", "50%", "50%", "100%", "100%"], opacity: [0, 1, 1, 1, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", times: [0, 0.25, 0.75, 0.9, 1] }}
                    style={{ x: "-50%" }}
                >
                    <div className="w-4 h-4 bg-[#00E5FF] rounded-full shadow-[0_0_15px_#00E5FF]"></div>
                </motion.div>
            </div>
        ),
        color: "bg-[#00FF41]",
        badge: "⭐ RECOMENDADO",
    },
];

function TiltCard({ children, index, badge }: { children: ReactNode; index: number; badge?: string }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 100, damping: 30 });
    const mouseY = useSpring(y, { stiffness: 100, damping: 30 });

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        const xPct = (clientX - left) / width - 0.5;
        const yPct = (clientY - top) / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

    // For the glow effect
    const glowX = useTransform(mouseX, [-0.5, 0.5], ["0%", "100%"]);
    const glowY = useTransform(mouseY, [-0.5, 0.5], ["0%", "100%"]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{
                opacity: 1,
                scale: 1,
                filter: ["drop-shadow(0 0 0px rgba(0,255,65,0))", "drop-shadow(0 0 25px rgba(0,255,65,0.3))", "drop-shadow(0 0 0px rgba(0,255,65,0))"]
            }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative h-full"
        >
            <div
                style={{
                    transform: "translateZ(50px)",
                    transformStyle: "preserve-3d",
                }}
                className="group relative h-full flex flex-col p-6 md:p-8 rounded-2xl md:rounded-3xl bg-zinc-900/50 backdrop-blur-xl overflow-hidden border-[0.5px] border-zinc-800 transition-all duration-500 shadow-2xl hover:border-[#00FF41]/40"
            >
                {/* Dynamic Glow Effect */}
                <motion.div
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                        background: useTransform(
                            [glowX, glowY],
                            ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(0, 255, 65, 0.1), transparent 80%)`
                        ),
                    }}
                />

                {/* Levísimo resplandor interno verdoso */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,255,65,0.03),transparent_60%)] pointer-events-none" />
                
                {badge && (
                    <div
                        className="absolute top-6 right-6 px-3 py-1 bg-zinc-950/80 border border-[#00E5FF]/50 text-[#00E5FF] text-[10px] font-bold uppercase rounded-full tracking-wider backdrop-blur-sm shadow-[0_0_10px_rgba(0,229,255,0.2)] z-20"
                        style={{ transform: "translateZ(40px)" }}
                    >
                        {badge}
                    </div>
                )}

                <div className="relative z-10 flex flex-col h-full" style={{ transform: "translateZ(40px)" }}>
                    <div className="mb-6 flex items-center justify-center w-20 h-20 rounded-2xl bg-[#00FF41] shadow-lg shadow-[#00FF41]/20">
                        {Array.isArray(children) ? children[0] : children}
                    </div>
                    {Array.isArray(children) ? children.slice(1) : null}
                </div>
            </div>
        </motion.div>
    );
}

export default function Services() {

    return (
        <section id="soluciones" className="dark py-20 bg-black relative text-gray-900 dark:text-white transition-colors duration-300">
            <div className="container mx-auto px-4" style={{ perspective: "1000px" }}>
                <motion.div
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
                        Cómo la IA puede <span className="text-[#00FF41]">trabajar para ti</span>
                    </h2>
                    <p className="text-sm md:text-lg font-sans text-zinc-400 max-w-2xl mx-auto">
                        Elige tu punto de partida. Nosotros nos encargamos del resto
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-stretch">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="h-full"
                        >
                            <TiltCard index={index} badge={service.badge}>
                                {service.icon}
                                <div className="mt-6 flex flex-col flex-1 h-full">
                                    <div>
                                        <h3 className="text-lg md:text-xl font-semibold text-white tracking-wide mb-2">{service.title}</h3>
                                        <p className="text-xs md:text-base font-sans text-zinc-400 leading-relaxed">{service.description}</p>
                                    </div>

                                    {/* Inline Visual Animation (Enlarged & Centered) */}
                                    <div className="mt-auto pt-8 flex items-center justify-center w-full min-h-[220px]">
                                        <div className="w-full flex items-center justify-center scale-[0.85] md:scale-[0.80] lg:scale-90 origin-center pb-4">
                                            {service.visual}
                                        </div>
                                    </div>
                                </div>
                            </TiltCard>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center">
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
                absolute inset-0 w-0 bg-[#00FF41]/20
                transition-all duration-500 ease-out
                group-hover:w-full
              "
                        />
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Te Ayudamos a Elegir
                            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                    </a>
                </div>
            </div>
        </section>
    );
}
