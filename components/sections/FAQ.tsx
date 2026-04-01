"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "¿Mi empresa es demasiado compleja (o tradicional) para la IA?",
        answer: "La IA no necesita empresas modernas ni perfectas. De hecho, donde más brillan nuestras automatizaciones es en los negocios tradicionales que tienen procesos manuales y cuellos de botella. Si tu equipo usa el email, hojas de cálculo, WhatsApp o un CRM estándar, ya tienes todo lo necesario para empezar a automatizar y recortar costes.",
    },
    {
        question: "¿Cómo sé que esto realmente me está dando rentabilidad?",
        answer: "Porque lo medimos desde el día uno. Antes de implementar nada, calculamos cuántas horas y euros te cuesta un proceso manual. Una vez automatizado, verás exactamente cuánto tiempo ha recuperado tu equipo para dedicarlo a vender más. El retorno de inversión (ROI) es claro y directo.",
    },
    {
        question: "Si la IA gestiona mis procesos, ¿pierdo el control de lo que pasa en mi empresa?",
        answer: "Al contrario, ganas visibilidad absoluta. Cuando un empleado hace algo a mano, el proceso está solo en su cabeza. Si se va, tienes un problema. Al automatizar con nosotros, los procesos quedan trazados y documentados. Tú defines las reglas de negocio y los límites de la IA, y siempre tienes la última palabra sobre lo que se ejecuta.",
    },
    {
        question: "¿Tenemos que parar la empresa y automatizarlo todo de golpe?",
        answer: "Rotundamente no. El mayor error es intentar abarcar toda la empresa el primer día. Trabajamos de forma modular: identificamos el proceso que más horas y dinero te está costando ahora mismo, lo automatizamos, mides el retorno real y, con ese beneficio ya en el bolsillo, escalamos al siguiente departamento.",
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="dark py-24 bg-zinc-950 relative text-white transition-colors duration-300">
            <div className="container mx-auto px-4 z-10 relative">
                <motion.div
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                        Resuelve tus <span className="text-[#00FF41]">dudas</span> antes de dar el paso
                    </h2>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: index * 0.15, duration: 0.6, ease: "easeOut" }}
                                className="bg-zinc-900/50 backdrop-blur-xl border-[0.5px] border-zinc-800 rounded-2xl mb-4 px-6 overflow-hidden transition-colors duration-300 hover:border-[#00FF41]/30"
                            >
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                                    aria-expanded={isOpen}
                                >
                                    <h3 className="text-xl font-semibold text-white tracking-wide mb-2 group-hover:text-[#00FF41] transition-colors duration-300">
                                        {faq.question}
                                    </h3>
                                    <div className="ml-4 flex-shrink-0 text-zinc-500 group-hover:text-[#00FF41] transition-colors duration-300">
                                        {isOpen ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                                    </div>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-6 text-sm md:text-base font-sans text-zinc-400 leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
