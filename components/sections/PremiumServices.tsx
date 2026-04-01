"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, ArrowRight, Layers, Bot, Sparkles, Fingerprint, BrainCircuit } from "lucide-react";
import { ReactNode } from "react";
import { useModal } from "@/components/modal-context";

interface PremiumServiceProps {
    title: string;
    description: string;
    icon: ReactNode;
    features: string[];
    gradient: string;
    index: number;
}

const PremiumServiceCard = ({ title, description, icon, features, gradient, index }: PremiumServiceProps) => {
    const { openModal } = useModal();

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.2 }}
            className="group relative flex flex-col p-8 md:p-12 rounded-[2.5rem] bg-zinc-900/40 backdrop-blur-3xl border border-zinc-800/50 overflow-hidden hover:border-[#00FF41]/30 transition-all duration-700 shadow-2xl"
        >
            {/* Background Gradient Mesh */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none bg-gradient-to-br ${gradient}`} />
            
            {/* Top Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-[#00FF41]/50 to-transparent blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative z-10">
                <div className="mb-8 inline-flex items-center justify-center p-4 rounded-2xl bg-zinc-950 border border-zinc-800 group-hover:scale-110 group-hover:border-[#00FF41]/50 transition-all duration-500 shadow-inner">
                    <div className="text-[#00FF41]">
                        {icon}
                    </div>
                </div>

                <h3 className="text-lg md:text-2xl font-bold text-white mb-4 tracking-tight leading-tight">
                    {title}
                </h3>
                
                <p className="text-sm md:text-base text-zinc-400 mb-8 leading-relaxed font-sans">
                    {description}
                </p>

                <ul className="space-y-4 mb-10">
                    {features.map((feature, i) => (
                        <motion.li 
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + (i * 0.1) }}
                            className="flex items-center gap-3 text-zinc-300 group/item"
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00FF41] group-hover/item:scale-150 transition-transform duration-300" />
                            <span className="text-sm md:text-base font-sans leading-relaxed">{feature}</span>
                        </motion.li>
                    ))}
                </ul>

                <motion.button
                    onClick={openModal}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-auto inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#00FF41] text-black font-bold text-xs uppercase tracking-widest hover:bg-[#00FF41] transition-all shadow-[0_0_20px_rgba(0,255,65,0.3)] mb-4"
                >
                    Obtener Blueprint <ArrowRight className="w-4 h-4" />
                </motion.button>
            </div>

            {/* Abstract Decorative Element */}
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[#00FF41]/10 rounded-full blur-[80px] group-hover:bg-[#00FF41]/20 transition-all duration-700 -z-10" />
        </motion.div>
    );
};

export default function PremiumServices() {
    return (
        <section id="premium" className="relative py-24 md:py-32 bg-black overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00FF41]/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mb-20"
                >
                    <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-[#00FF41]/10 border border-[#00FF41]/20 text-[#00FF41] text-xs font-bold tracking-[0.2em] uppercase">
                        Servicios Elite
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 tracking-tight leading-tight">
                        Soluciones <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF41] to-[#00d4ff]">Premium</span> de Nueva Generación
                    </h2>
                    <p className="text-sm md:text-lg text-zinc-400 leading-relaxed font-sans max-w-2xl">
                        Desarrollamos infraestructura de IA robusta diseñada para liderar el mercado y transformar la operativa de tu negocio.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                    <PremiumServiceCard
                        index={0}
                        title="Desarrollo de SAAS a medida con IA"
                        description="Creamos plataformas de software escalables que integran modelos de lenguaje y procesamiento de datos para automatizar el core de tu producto."
                        icon={<Layers className="w-10 h-10" />}
                        features={[
                            "Arquitectura escalable en la nube",
                            "Integración de ChatGPT (GPT-4o, Claude 3.5)",
                            "Interfaces de usuario de alto impacto",
                            "Panel de análisis predictivo"
                        ]}
                        gradient="from-[#00FF41]/20 to-[#00d4ff]/20"
                    />
                    
                    <PremiumServiceCard
                        index={1}
                        title="Agente Autónomo para tu empresa"
                        description="Sistemas inteligentes con capacidad de razonamiento que ejecutan flujos complejos, toman decisiones y actúan en tus herramientas 24/7."
                        icon={<Fingerprint className="w-10 h-10" />}
                        features={[
                            "Capacidad de ejecución multicanal",
                            "Memoria persistente y contexto real",
                            "Conexión con APIs y CRMs",
                            "Autonomía total bajo supervisión"
                        ]}
                        gradient="from-[#00d4ff]/20 to-[#00FF41]/20"
                    />
                </div>
            </div>
        </section>
    );
}
