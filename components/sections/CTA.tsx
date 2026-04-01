"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Phone } from "lucide-react";

export default function CTA() {
    const phoneNumber = "34936940512";
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Ejecutar script de Cal.com
        (function (C: any, A: string, L: string) {
            let p = function (a: any, ar: any) { a.q.push(ar); };
            let d = C.document;
            C.Cal = C.Cal || function () {
                let cal = C.Cal; let ar = arguments;
                if (!cal.loaded) {
                    cal.ns = {}; cal.q = cal.q || [];
                    d.head.appendChild(d.createElement("script")).src = A;
                    cal.loaded = true;
                }
                if (ar[0] === L) {
                    const api: any = function () { p(api, arguments); };
                    const namespace = ar[1];
                    api.q = api.q || [];
                    if (typeof namespace === "string") {
                        cal.ns[namespace] = cal.ns[namespace] || api;
                        p(cal.ns[namespace], ar);
                        p(cal, ["initNamespace", namespace]);
                    } else p(cal, ar);
                    return;
                }
                p(cal, ar);
            };
        })(window, "https://app.cal.com/embed/embed.js", "init");

        const Cal = (window as any).Cal;

        Cal("init", "consultoria", { origin: "https://app.cal.com" });

        Cal.ns.consultoria("inline", {
            elementOrSelector: "#my-cal-inline-consultoria",
            config: { "layout": "month_view", "useSlotsViewOnSmallScreen": "true", "theme": "dark" },
            calLink: "iautomationlabs/consultoria",
        });

        Cal.ns.consultoria("ui", {
            theme: "dark",
            cssVarsPerTheme: { dark: { "cal-brand": "#00FF41" } },
            hideEventTypeDetails: true,
            layout: "month_view"
        });

        // Simular carga para el loader (opcional, Cal.com no provee callback directo fácil aquí)
        setTimeout(() => setIsLoaded(true), 1500);
    }, []);

    return (
        <section id="contacto" className="dark py-24 bg-black relative text-white transition-colors duration-300 border-t border-zinc-800 font-sans">
            {/* Mesh Gradient Background sutil */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,65,0.2),transparent_70%)] pointer-events-none" />

            <div className="container mx-auto px-4 z-10 relative max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Columna Izquierda (Copy) */}
                    <motion.div
                        initial={{ opacity: 0, filter: "blur(10px)" }}
                        whileInView={{ opacity: 1, filter: "blur(0px)" }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.4 }}
                        className="flex flex-col gap-8"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                            Reserva tu <span className="text-[#00FF41]">auditoría 1:1</span>
                        </h2>

                        <p className="text-base md:text-lg font-sans text-zinc-400 max-w-2xl mx-auto">
                            Analizaremos tus procesos manuales y te diremos exactamente cuánto tiempo y dinero puedes ahorrar con IA. Empecemos a devolverle horas a tu empresa.
                        </p>

                        <ul className="space-y-6 mt-4">
                            {[
                                "Diagnóstico de tus cuellos de botella.",
                                "Propuesta de automatización sin compromiso.",
                                "Cero humo, resultados reales."
                            ].map((item, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ delay: 0.2 + (index * 0.15), duration: 0.6, ease: "easeOut" }}
                                    className="flex items-start gap-4 text-lg font-sans text-zinc-300"
                                >
                                    <CheckCircle2 className="w-7 h-7 text-[#00FF41] shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </motion.li>
                            ))}
                        </ul>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                            className="mt-4 flex flex-col sm:flex-row gap-4"
                        >
                            <a
                                href={`tel:+${phoneNumber}`}
                                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-zinc-900/50 border border-[#00FF41]/30 text-[#00FF41] font-bold text-sm tracking-widest uppercase hover:bg-[#00FF41]/10 hover:border-[#00FF41] transition-all duration-300 group shadow-[0_0_15px_rgba(0,255,65,0.1)]"
                            >
                                <Phone className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                Llamar Ahora
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Columna Derecha (Calendario) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="w-full relative"
                    >
                        <div className="bg-zinc-950 rounded-[2rem] border-[0.5px] border-zinc-800 p-2 sm:p-4 shadow-2xl h-[600px] w-full flex flex-col relative overflow-hidden group">

                            {/* Hover effect en el borde */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#00FF41]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            {!isLoaded && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950 z-10">
                                    <Loader2 className="w-10 h-10 text-[#00FF41] animate-spin mb-4" />
                                    <span className="text-zinc-500 font-sans font-medium">Cargando calendario...</span>
                                </div>
                            )}

                            <div
                                style={{ width: "100%", height: "100%", overflow: "scroll" }}
                                id="my-cal-inline-consultoria"
                                className="custom-scrollbar relative z-20"
                            ></div>

                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
