"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const cases = [
    {
        id: 1,
        client: "Talleres Martín Sánchez",
        logo: "/logo-martin-v2.jpg",
        tag: "Automatización Industrial",
        title: "Procesamiento de Albaranes con IA",
        challenge: "El equipo dedicaba 15 horas semanales a la entrada manual de datos, con un margen de error del 5% que causaba retrasos en la facturación.",
        solution: "Implementación de un motor OCR especializado con IA que extrae datos de albaranes manuscritos y digitales con un 99.8% de precisión.",
        result: "Ahorro de 60 horas mensuales. Errores reducidos a cero. El personal ahora se enfoca en tareas de valor estratégico.",
    },
    {
        id: 2,
        client: "La Tienda del Barman",
        logo: "/logo-ltdb.svg",
        tag: "E-Commerce & Logística",
        title: "Entrada de Pedidos Hiper-Eficiente",
        challenge: "Cuello de botella en la recepción de pedidos por PDF. Los retrasos en la tramitación impedían el envío en el mismo día.",
        solution: "Agente de IA autónomo que procesa PDFs al instante y sincroniza el inventario en tiempo real con el software central.",
        result: "Tiempo de procesamiento reducido de 12 minutos a 4 segundos por pedido. Capacidad de escalado ilimitada sin contratar más personal.",
    },
    {
        id: 3,
        client: "Servei Seguretat",
        logo: "/logo-servei.png",
        tag: "Seguridad y Administración",
        title: "Automatización de Flujos Documentales",
        challenge: "Gestión caótica de cientos de documentos físicos diarios. Pérdida recurrente de información crítica y lentitud operativa.",
        solution: "Sistema inteligente de clasificación y extracción de datos que digitaliza el 100% del archivo físico de forma autónoma.",
        result: "Acceso instantáneo a la información. Eficiencia administrativa aumentada en un 85%. Recuperación total del control de datos.",
    },
    {
        id: 4,
        client: "Grupo Deleitas",
        logo: "/logo-deleitas.svg",
        tag: "Distribución HORECA",
        title: "Optimización de Operaciones",
        challenge: "La entrada manual de pedidos de clientes saturaba el departamento de ventas, impidiendo la prospección activa de nuevos clientes.",
        solution: "Integración de un puente de IA que convierte cada pedido recibido en una orden de preparación automática.",
        result: "Incremento del 40% en capacidad de ventas. El equipo comercial ahora se dedica a vender, no a picar datos.",
    }
];

export default function CasosExito2() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % cases.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length);
    };

    return (
        <section id="casos-de-exito" className="py-24 bg-black relative overflow-hidden">
            <div className="container mx-auto px-4 z-10 relative">
                <motion.div
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-4"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                        Casos de éxito: <br className="hidden md:block" />
                        <span className="bg-gradient-to-r from-[#00FF41] to-[#00E5FF] text-transparent bg-clip-text">Negocios que ya han dado el salto</span>
                    </h2>
                    <p className="text-base md:text-lg font-sans text-zinc-400 max-w-2xl mx-auto mb-8 mt-6">
                        No solo vendemos tecnología. Implementamos soluciones reales que transforman la cuenta de resultados de nuestros clientes.
                    </p>
                </motion.div>
            </div>

            <div className="relative h-[650px] md:h-[720px] flex items-center justify-center perspective-[2000px] overflow-visible mt-4">
                {/* Carousel Container */}
                <div className="relative w-full max-w-6xl h-full flex items-center justify-center">
                    <AnimatePresence initial={false}>
                        {cases.map((item, index) => {
                            let offset = index - currentIndex;
                            
                            if (offset > 1) offset = offset - cases.length;
                            if (offset < -1) offset = offset + cases.length;

                            const isActive = offset === 0;

                            if (Math.abs(offset) > 1) return null;

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{
                                        opacity: isActive ? 1 : 0.35,
                                        scale: isActive ? (typeof window !== 'undefined' && window.innerWidth < 768 ? 1.02 : 1.05) : 0.75,
                                        x: typeof window !== 'undefined' && window.innerWidth < 768 ? offset * (window.innerWidth * 0.9) : offset * 450,
                                        rotateY: offset * -25,
                                        z: isActive ? 0 : -100,
                                        zIndex: isActive ? 10 : 1,
                                    }}
                                    whileHover={!isActive ? { opacity: 0.55 } : {}}
                                    transition={{
                                        duration: 0.8,
                                        ease: [0.19, 1, 0.22, 1],
                                    }}
                                    drag={isActive ? "x" : false}
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.2}
                                    onDragEnd={(e, { offset: dragOffset }) => {
                                        if (dragOffset.x > 80) {
                                            prevSlide();
                                        } else if (dragOffset.x < -80) {
                                            nextSlide();
                                        }
                                    }}
                                    onClick={() => offset !== 0 && setCurrentIndex(index)}
                                    className={`absolute w-[88vw] md:w-[480px] h-[520px] md:h-[650px] rounded-3xl p-5 md:p-10 backdrop-blur-xl border-[0.5px] cursor-pointer flex flex-col group/card ${
                                        isActive 
                                        ? "bg-zinc-900/60 border-zinc-700 shadow-2xl shadow-[#00FF41]/10" 
                                        : "bg-zinc-900/30 border-zinc-800"
                                    }`}
                                >
                                    {/* Header: Logo */}
                                    <div className="mb-4 md:mb-6 flex flex-col items-start gap-3 md:gap-4">
                                        {item.logo && (
                                            <div className="h-6 md:h-12 relative w-full overflow-visible transition-all duration-500">
                                                <Image
                                                    src={item.logo}
                                                    alt={`Logo de ${item.client}`}
                                                    fill
                                                    style={{ 
                                                        mixBlendMode: (item.logo.endsWith('.jpg') || item.logo.endsWith('.jpeg')) ? 'screen' : 'normal',
                                                        filter: (item.logo.endsWith('.jpg') || item.logo.endsWith('.jpeg'))
                                                            ? "invert(1) grayscale(1) contrast(200%) brightness(1.2)" 
                                                            : "brightness(0) invert(1)"
                                                    }}
                                                    className={`object-contain object-left transition-all duration-500 ${isActive ? 'opacity-100 scale-100' : 'opacity-60 scale-90'}`}
                                                />
                                            </div>
                                        )}
                                        <span className="inline-block px-3 py-1 rounded-full bg-zinc-800/50 border-[0.5px] border-zinc-700 text-zinc-300 font-sans text-[10px] md:text-sm font-medium tracking-wide">
                                            {item.tag}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className={`text-base md:text-xl font-bold tracking-tight mb-4 md:mb-6 leading-tight transition-colors duration-300 ${isActive ? 'text-[#00FF41]' : 'text-white'}`}>
                                        {item.title}
                                    </h3>

                                    {/* Body - Visible on all cards now */}
                                    <div className="space-y-6 flex-grow">
                                        <div>
                                            <div className="text-xs md:text-sm font-bold font-sans tracking-widest uppercase text-zinc-400 mb-2">El Reto</div>
                                            <p className="text-sm md:text-base font-sans text-zinc-400 leading-relaxed line-clamp-3 md:line-clamp-none">
                                                {item.challenge}
                                            </p>
                                        </div>

                                        <div>
                                            <div className="text-xs md:text-sm font-bold font-sans tracking-widest uppercase text-zinc-400 mb-2">La Solución</div>
                                            <p className="text-sm md:text-base font-sans text-zinc-400 leading-relaxed line-clamp-3 md:line-clamp-none">
                                                {item.solution}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Footer - Visible on all cards now */}
                                    <div className="mt-auto pt-4 md:pt-6 border-t border-zinc-800/50">
                                        <div className="text-[10px] md:text-sm font-bold font-sans tracking-widest uppercase text-[#00FF41] mb-2 md:mb-3 flex items-center gap-2">
                                            <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" /> Resultados
                                        </div>
                                        <p className="text-xs md:text-base font-sans leading-relaxed text-zinc-100">
                                            {item.result}
                                        </p>
                                    </div>


                                </motion.div>
                            );
                        })}
                    </AnimatePresence>

                    {/* External Navigation Arrows */}
                    <button 
                        onClick={prevSlide}
                        className="absolute left-1 md:left-4 xl:-left-12 top-1/2 -translate-y-1/2 p-2 md:p-3 rounded-full bg-zinc-900/60 backdrop-blur-md border border-[#00FF41]/30 text-[#00FF41]/70 hover:text-[#00FF41] hover:border-[#00FF41] hover:bg-[#00FF41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.3)] transition-all duration-300 z-40 group"
                    >
                        <ChevronLeft className="w-5 h-5 md:w-8 md:h-8 group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <button 
                        onClick={nextSlide}
                        className="absolute right-1 md:right-4 xl:-right-12 top-1/2 -translate-y-1/2 p-2 md:p-3 rounded-full bg-zinc-900/60 backdrop-blur-md border border-[#00FF41]/30 text-[#00FF41]/70 hover:text-[#00FF41] hover:border-[#00FF41] hover:bg-[#00FF41]/10 hover:shadow-[0_0_15px_rgba(0,255,65,0.3)] transition-all duration-300 z-40 group"
                    >
                        <ChevronRight className="w-5 h-5 md:w-8 md:h-8 group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* Dot Indicators */}
                    <div className="absolute -bottom-8 md:-bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-30">
                        {cases.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                                    index === currentIndex 
                                        ? "bg-[#00FF41] w-8 shadow-[0_0_10px_rgba(0,255,65,0.5)]" 
                                        : "bg-zinc-700 hover:bg-zinc-500"
                                }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
