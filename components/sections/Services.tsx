"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Bot, Workflow, Lightbulb, ArrowRight } from "lucide-react";
import { useModal } from "@/components/modal-context";
import { MouseEvent, ReactNode } from "react";

const services = [
    {
        icon: <Bot className="w-12 h-12 text-carbon-black" />,
        title: "Agentes de IA",
        description: "Asistentes que trabajan 24/7 sin descanso. Atienden clientes, cualifican leads y cierran citas mientras tú duermes.",
        features: ["Chatbots inteligentes", "Agentes de voz", "Asistentes WhatsApp y email"],
        color: "bg-neon-green",
    },
    {
        icon: <Workflow className="w-12 h-12 text-carbon-black" />,
        title: "Automatizaciones",
        description: "Eliminamos el trabajo manual que te roba tiempo. Conectamos tus herramientas para que todo fluya solo.",
        features: [
            "Lead entra → se añade al CRM → recibe email automático",
            "Factura generada → enviada al cliente → registrada en contabilidad",
            "Cita agendada → recordatorio WhatsApp → seguimiento post-cita"
        ],
        color: "bg-neon-green",
    },
    {
        icon: <Lightbulb className="w-12 h-12 text-carbon-black" />,
        title: "Consultoría Estratégica",
        description: "No sabes por dónde empezar? Analizamos tu negocio y diseñamos el plan perfecto para ti.",
        features: [
            "Detectamos dónde pierdes más tiempo",
            "Plan de acción claro y priorizado",
            "Te acompañamos en cada paso"
        ],
        color: "bg-neon-green",
        badge: "⭐ RECOMENDADO",
    },
];

function TiltCard({ children, index, badge }: { children: ReactNode; index: number; badge?: string }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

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

    const rotateX = useTransform(mouseY, [-0.5, 0.5], [20, -20]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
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
                    transform: "translateZ(20px)",
                    transformStyle: "preserve-3d",
                }}
                className="group relative h-full p-8 rounded-2xl bg-white dark:bg-carbon-black border border-gray-200 dark:border-white/10 hover:border-neon-green/50 dark:hover:border-neon-green/50 transition-all duration-300 shadow-lg dark:shadow-2xl hover:shadow-[0_0_30px_rgba(0,255,136,0.15)]"
            >
                {badge && (
                    <div
                        className="absolute top-6 right-6 px-3 py-1 bg-neon-green text-black text-[10px] font-bold uppercase rounded-full tracking-wider animate-pulse shadow-[0_0_10px_rgba(0,255,136,0.4)] z-20"
                        style={{ transform: "translateZ(30px)" }}
                    >
                        {badge}
                    </div>
                )}

                <div className="relative z-10 flex flex-col h-full" style={{ transform: "translateZ(30px)" }}>
                    <div className="mb-6 flex items-center justify-center w-20 h-20 rounded-2xl bg-neon-green shadow-lg shadow-neon-green/20">
                        {Array.isArray(children) ? children[0] : children}
                    </div>
                    {Array.isArray(children) ? children.slice(1) : null}
                </div>
            </div>
        </motion.div>
    );
}

export default function Services() {
    const { openModal } = useModal();

    return (
        <section id="servicios" className="py-20 bg-white dark:bg-carbon-black relative text-gray-900 dark:text-white transition-colors duration-300">
            <div className="container mx-auto px-4" style={{ perspective: "1000px" }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-display mb-4 text-gray-900 dark:text-white">
                        Cómo la IA puede <span className="text-neon-green">trabajar para ti</span>
                    </h2>
                    <p className="text-gray-600 dark:text-white/80 text-xl max-w-2xl mx-auto">
                        Elige tu punto de partida. Nosotros nos encargamos del resto.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="h-full"
                        >
                            <TiltCard index={index} badge={service.badge}>
                                {service.icon}
                                <div className="mt-6">
                                    <h3 className="text-2xl font-bold mb-4 font-display text-gray-900 dark:text-white">{service.title}</h3>
                                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 flex-grow">{service.description}</p>

                                    <ul className="space-y-4 mt-auto">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-4 text-base text-gray-700 dark:text-gray-200">
                                                <div className="w-2.5 h-2.5 rounded-full bg-neon-green mt-1.5 shrink-0" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </TiltCard>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center">
                    <button
                        onClick={openModal}
                        className="group relative px-10 py-5 bg-transparent border-2 border-neon-green text-green-700 dark:text-neon-green font-black uppercase text-[15px] tracking-widest rounded-xl hover:text-black transition-colors duration-300 overflow-hidden flex items-center gap-3 active:scale-95"
                    >
                        <span className="absolute inset-0 w-0 bg-neon-green transition-all duration-300 ease-out group-hover:w-full" />
                        <span className="relative z-10 flex items-center gap-3">
                            ¿NO SABES CUÁL NECESITAS? TE AYUDAMOS
                            <ArrowRight className="w-5 h-5" />
                        </span>
                    </button>
                </div>
            </div>
        </section>
    );
}
