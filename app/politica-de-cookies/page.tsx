"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Cookie, List, Settings, RefreshCw, Mail, Laptop, Info } from "lucide-react";
import Link from "next/link";

export default function PoliticaCookies() {
    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-300 font-sans py-32 px-4 relative overflow-hidden">
            {/* Background elements (consistency with Home) */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00FF41]/20 to-transparent" />
            
            <div className="container mx-auto max-w-4xl relative z-10">


                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        Política de <span className="text-[#00FF41]">Cookies</span>
                    </h1>
                    <div className="w-20 h-1 bg-[#00FF41] mb-8" />
                    
                    <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-8 rounded-2xl flex items-start gap-4">
                        <Info className="text-[#00FF41] w-6 h-6 mt-1 flex-shrink-0" />
                        <p className="text-lg leading-relaxed text-zinc-400">
                            En iautomationlabs.com valoramos tu privacidad y transparencia. Por ello, te informamos que solo utilizamos cookies técnicas esenciales para el funcionamiento del sitio.
                        </p>
                    </div>
                </motion.div>

                {/* Sections */}
                <div className="space-y-12">
                    {/* Section 1 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Cookie className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">1. ¿Qué son las cookies?</h2>
                        </div>
                        <p className="leading-relaxed">
                            Las cookies son pequeños archivos de texto que se almacenan en su dispositivo (ordenador, tablet o smartphone) cuando visita un sitio web. Sirven para que el sitio web sea capaz de recordar información sobre su visita, como su idioma preferido y otras opciones, lo que puede facilitar su próxima visita y hacer que el sitio le resulte más útil.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 2 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <List className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">2. Cookies utilizadas</h2>
                        </div>
                        <p className="leading-relaxed mb-4">
                            iautomationlabs.com solo utiliza cookies técnicas estrictamente necesarias. No se utilizan cookies de análisis, publicidad ni seguimiento de terceros.
                        </p>
                        
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse border border-zinc-800 rounded-xl overflow-hidden">
                                <thead>
                                    <tr className="bg-zinc-900">
                                        <th className="p-4 border-b border-zinc-800 text-white">Nombre</th>
                                        <th className="p-4 border-b border-zinc-800 text-white">Tipo</th>
                                        <th className="p-4 border-b border-zinc-800 text-white">Finalidad</th>
                                        <th className="p-4 border-b border-zinc-800 text-white">Duración</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="hover:bg-zinc-900/40 transition-colors">
                                        <td className="p-4 border-b border-zinc-800 font-mono text-sm text-[#00FF41]">Cookie de sesión</td>
                                        <td className="p-4 border-b border-zinc-800">Técnica propia</td>
                                        <td className="p-4 border-b border-zinc-800">Mantener la sesión activa del usuario.</td>
                                        <td className="p-4 border-b border-zinc-800">Sesión</td>
                                    </tr>
                                    <tr className="hover:bg-zinc-900/40 transition-colors">
                                        <td className="p-4 border-b border-zinc-800 font-mono text-sm text-[#00FF41]">Preferencias interfaz</td>
                                        <td className="p-4 border-b border-zinc-800">Técnica propia</td>
                                        <td className="p-4 border-b border-zinc-800">Recordar configuración básica de visualización.</td>
                                        <td className="p-4 border-b border-zinc-800">Sesión</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 3 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Laptop className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">3. Cookies de Cal.com</h2>
                        </div>
                        <p className="leading-relaxed">
                            Al interactuar con el formulario de reserva de citas integrado de Cal.com, esta plataforma puede instalar sus propias cookies técnicas necesarias para gestionar la disponibilidad y la reserva. Puede consultar más detalles en la política de privacidad de Cal.com (cal.com/privacy).
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 4 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Settings className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">4. Cómo desactivarlas</h2>
                        </div>
                        <p className="leading-relaxed mb-6">
                            Puede permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la configuración de las opciones del navegador instalado en su ordenador:
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 rounded-xl border border-zinc-800 bg-zinc-900/30">
                                <h3 className="text-white font-bold mb-2">Google Chrome</h3>
                                <p className="text-sm">Configuración → Privacidad y seguridad → Cookies y otros datos de sitios.</p>
                            </div>
                            <div className="p-6 rounded-xl border border-zinc-800 bg-zinc-900/30">
                                <h3 className="text-white font-bold mb-2">Mozilla Firefox</h3>
                                <p className="text-sm">Opciones → Privacidad y seguridad → Cookies y datos del sitio.</p>
                            </div>
                            <div className="p-6 rounded-xl border border-zinc-800 bg-zinc-900/30">
                                <h3 className="text-white font-bold mb-2">Safari</h3>
                                <p className="text-sm">Preferencias → Privacidad → Cookies y datos de sitios web.</p>
                            </div>
                            <div className="p-6 rounded-xl border border-zinc-800 bg-zinc-900/30">
                                <h3 className="text-white font-bold mb-2">Microsoft Edge</h3>
                                <p className="text-sm">Configuración → Privacidad, búsqueda y servicios → Cookies.</p>
                            </div>
                        </div>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 5 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <RefreshCw className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">5. Actualizaciones</h2>
                        </div>
                        <p className="leading-relaxed">
                            Esta política de cookies puede ser actualizada en función de nuevas exigencias legislativas o reglamentarias. En caso de que se añadan cookies de análisis o de terceros en el futuro, se solicitará el consentimiento explícito del usuario a través de un banner informativo.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 6 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Mail className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">6. Contacto</h2>
                        </div>
                        <p className="leading-relaxed">
                            Para cualquier consulta sobre nuestra política de cookies, puede contactar con nosotros en: <span className="text-[#00FF41]">guillem@iautomationlabs.com</span>
                        </p>
                    </section>
                </div>


            </div>
        </main>
    );
}
