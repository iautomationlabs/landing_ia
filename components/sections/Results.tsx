"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const results = [
    {
        image: "/logo-servei.png",
        alt: "Logo Servei",
        imgClass: "",
        category: "Gestión Administrativa",
        title: "Automatización de Albaranes",
        challenge: "El equipo perdía horas cada semana tecleando a mano los datos de cientos de albaranes, asumiendo el riesgo de errores humanos.",
        solution: "Sistema de IA con visión artificial (OCR) que lee, extrae y categoriza los datos del documento físico.",
        result: "Volcado de datos automático al programa de gestión en segundos. 100% del trabajo manual eliminado.",
    },
    {
        image: "/logo-deleitas.svg",
        alt: "Logo Deleitas",
        imgClass: "invert",
        category: "Ventas y Procesamiento",
        title: "Entrada de Pedidos Inteligente",
        challenge: "Cuello de botella administrativo al recibir pedidos en PDF, lo que retrasaba la gestión y el envío al cliente.",
        solution: "Automatización del flujo conectando un agente de extracción de datos directamente al software central de la empresa.",
        result: "Pedidos procesados al instante. El equipo deja de picar datos y los clientes reciben su mercancía más rápido.",
    }
];

export default function Results() {
    return (
        <section id="casos-de-exito" className="dark py-24 bg-black relative text-white transition-colors duration-300">
            <div className="container mx-auto px-4 z-10 relative">
                <motion.div
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                        Resultados reales. <br className="hidden md:block" />
                        <span className="bg-gradient-to-r from-[#00FF41] to-[#00E5FF] text-transparent bg-clip-text">IA trabajando en el mundo físico</span>
                    </h2>
                </motion.div>

                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    {results.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{
                                opacity: 1,
                                scale: 1,
                                boxShadow: ["0px 0px 0px rgba(0,255,102,0)", "0px 0px 30px rgba(0,255,102,0.3)", "0px 0px 0px rgba(0,255,102,0)"],
                                borderColor: ["rgba(255,255,255,0.1)", "rgba(0,255,102,0.8)", "rgba(255,255,255,0.1)"]
                            }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            className="bg-zinc-900/50 backdrop-blur-xl border-[0.5px] border-zinc-800 rounded-3xl p-8 md:p-10 hover:border-[#00FF41]/50 hover:shadow-2xl hover:shadow-[#00FF41]/10 hover:-translate-y-3 cursor-pointer transition-all duration-300 ease-out group flex flex-col h-full"
                        >
                            <div className="mb-6 flex flex-col items-start gap-4">
                                {item.image && (
                                    <div className="h-10 relative">
                                        <Image
                                            src={item.image}
                                            alt={item.alt}
                                            width={140}
                                            height={40}
                                            className={`h-full w-auto object-contain object-left opacity-90 group-hover:opacity-100 transition-opacity ${item.imgClass}`}
                                        />
                                    </div>
                                )}
                                <span className="inline-block px-4 py-1.5 rounded-full bg-zinc-800/50 border-[0.5px] border-zinc-700 text-zinc-300 font-sans text-sm font-medium tracking-wide">
                                    {item.category}
                                </span>
                            </div>

                            <h3 className="text-xl font-semibold text-white tracking-wide mb-2 group-hover:text-[#00FF41] transition-colors duration-300">
                                {item.title}
                            </h3>

                            <div className="space-y-6 flex-grow">
                                <div>
                                    <div className="text-xs md:text-sm font-bold font-sans tracking-widest uppercase text-zinc-400 mb-2">El Reto</div>
                                    <p className="text-sm md:text-base font-sans text-zinc-400 leading-relaxed">
                                        {item.challenge}
                                    </p>
                                </div>

                                <div>
                                    <div className="text-xs md:text-sm font-bold font-sans tracking-widest uppercase text-zinc-400 mb-2">La Solución</div>
                                    <p className="text-sm md:text-base font-sans text-zinc-400 leading-relaxed">
                                        {item.solution}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 pt-6 border-t border-zinc-800/50">
                                <div className="text-xs md:text-sm font-bold font-sans tracking-widest uppercase text-[#00FF41] mb-3 flex items-center gap-2">
                                    <CheckCircle2 className="w-5 h-5" /> El Resultado
                                </div>
                                <p className="text-sm md:text-base font-sans text-zinc-400 leading-relaxed text-white">
                                    {item.result}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
