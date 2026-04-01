"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Scale, Shield, FileText, AlertTriangle, Link as LinkIcon, Gavel } from "lucide-react";
import Link from "next/link";

export default function AvisoLegal() {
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
                        Aviso <span className="text-[#00FF41]">Legal</span>
                    </h1>
                    <div className="w-20 h-1 bg-[#00FF41] mb-8" />
                    
                    <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-8 rounded-2xl">
                        <p className="text-lg leading-relaxed text-zinc-400">
                            <span className="text-white font-bold block mb-2">Titular:</span>
                            Guillem Villalta Castro | NIF: 53323473C | Domicilio: Calle Anselm Clavé, 20, 4º 1ª, Viladecans, Barcelona | Email: guillem@iautomationlabs.com | Web: iautomationlabs.com
                        </p>
                    </div>
                </motion.div>

                {/* Sections */}
                <div className="space-y-12">
                    {/* Section 1 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Scale className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">1. Datos identificativos del titular</h2>
                        </div>
                        <p className="leading-relaxed">
                            En cumplimiento de lo previsto en la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa que el titular del presente sitio web es Guillem Villalta Castro, con NIF 53323473C y domicilio social en Calle Anselm Clavé, 20, 4º 1ª, Viladecans, Barcelona. Correo electrónico de contacto: guillem@iautomationlabs.com.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 2 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <FileText className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">2. Objeto y ámbito de aplicación</h2>
                        </div>
                        <p className="leading-relaxed">
                            El presente Aviso Legal regula el acceso y uso del sitio web iautomationlabs.com, titularidad de Guillem Villalta Castro. El acceso al sitio web implica la aceptación plena y sin reservas de las presentes condiciones por parte del usuario. El titular se reserva la facultad de efectuar, en cualquier momento y sin necesidad de previo aviso, cualquier modificación de la información contenida en el sitio web.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 3 */ }
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Shield className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">3. Propiedad intelectual e industrial</h2>
                        </div>
                        <p className="leading-relaxed">
                            Todos los contenidos del sitio web (incluyendo textos, gráficos, logotipos, iconos de botones, imágenes, clips de audio y software) son propiedad de Guillem Villalta Castro o de terceros que han autorizado su uso, protegidos por la legislación española e internacional sobre propiedad intelectual e industrial. Queda terminantemente prohibida cualquier modalidad de explotación, incluyendo la reproducción, distribución, comunicación pública y transformación, sin la autorización previa y por escrito del titular.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 4 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <AlertTriangle className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">4. Exclusión de responsabilidad</h2>
                        </div>
                        <p className="leading-relaxed">
                            Guillem Villalta Castro no se hace responsable de los daños y perjuicios de cualquier naturaleza que pudieran derivarse del uso del sitio web, incluyendo errores u omisiones en los contenidos, la falta de disponibilidad del sitio, o la transmisión de virus o programas maliciosos, a pesar de haber adoptado todas las medidas tecnológicas necesarias para evitarlo. El titular se reserva el derecho a interrumpir o denegar de forma discrecional, en cualquier momento y sin necesidad de previo aviso, el acceso a cualquier usuario a los contenidos ofrecidos.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 5 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <LinkIcon className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">5. Enlaces a terceros</h2>
                        </div>
                        <p className="leading-relaxed">
                            El sitio web puede contener enlaces a páginas de terceros. Guillem Villalta Castro no ejerce ningún control sobre dichos sitios, por lo que no se hace responsable de sus contenidos, políticas de privacidad o términos de uso. La inclusión de cualquier enlace no implica necesariamente una asociación, fusión o participación con las entidades conectadas.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 6 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Gavel className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">6. Legislación aplicable y jurisdicción</h2>
                        </div>
                        <p className="leading-relaxed">
                            Las presentes condiciones se rigen por la legislación española vigente. Para cualquier controversia, litigio o cuestión que pudiera suscitarse en relación con la interpretación o aplicación de este Aviso Legal, las partes se someten, con renuncia expresa a cualquier otro fuero, a los Juzgados y Tribunales de la ciudad de Barcelona.
                        </p>
                    </section>
                </div>


            </div>
        </main>
    );
}
