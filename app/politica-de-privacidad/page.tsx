"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, Database, Smartphone, Clock, Users, Fingerprint, Lock } from "lucide-react";
import Link from "next/link";

export default function PoliticaPrivacidad() {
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
                        Política de <span className="text-[#00FF41]">Privacidad</span>
                    </h1>
                    <div className="w-20 h-1 bg-[#00FF41] mb-8" />
                    
                    <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 p-8 rounded-2xl">
                        <p className="text-lg leading-relaxed text-zinc-400">
                            <span className="text-white font-bold block mb-2">Responsable del tratamiento:</span>
                            Guillem Villalta Castro | NIF: 53323473C | Dirección: Calle Anselm Clavé, 20, 4º 1ª, Viladecans, Barcelona | Email: guillem@iautomationlabs.com
                        </p>
                    </div>
                </motion.div>

                {/* Sections */}
                <div className="space-y-12">
                    {/* Section 1 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <ShieldCheck className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">1. Responsable del tratamiento</h2>
                        </div>
                        <p className="leading-relaxed">
                            El responsable del tratamiento de sus datos personales es Guillem Villalta Castro, con NIF 53323473C y domicilio en Calle Anselm Clavé, 20, 4º 1ª, Viladecans, Barcelona. Correo electrónico: guillem@iautomationlabs.com.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 2 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Database className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">2. Datos que recopilamos</h2>
                        </div>
                        <p className="leading-relaxed mb-4">
                            A través del formulario de reserva de auditoría 1:1 recopilamos los siguientes datos:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li><span className="text-white font-semibold">Nombre:</span> para identificar y personalizar la comunicación.</li>
                            <li><span className="text-white font-semibold">Email:</span> para la confirmación de la reserva y comunicaciones relacionadas.</li>
                            <li><span className="text-white font-semibold">Teléfono:</span> para contacto directo si fuera necesario.</li>
                            <li><span className="text-white font-semibold">Nombre de empresa:</span> para contextualizar la auditoría.</li>
                        </ul>
                        <p className="leading-relaxed mt-4">
                            <span className="text-white font-semibold">Base legal:</span> La base legal para el tratamiento es el consentimiento del usuario y la ejecución de medidas precontractuales o contractuales.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 3 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Smartphone className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">3. Plataforma Cal.com</h2>
                        </div>
                        <p className="leading-relaxed">
                            Las citas se gestionan a través de la plataforma externa Cal.com. Al completar el formulario de reserva, usted también acepta los Términos y la Política de Privacidad de Cal.com, que actúa como encargado del tratamiento de datos para la gestión técnica de la agenda.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 4 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Clock className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">4. Conservación</h2>
                        </div>
                        <p className="leading-relaxed">
                            Los datos personales se conservarán mientras dure la relación de servicio y, posteriormente, durante los periodos legalmente exigidos para atender posibles responsabilidades.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 5 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Users className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">5. Destinatarios</h2>
                        </div>
                        <p className="leading-relaxed">
                            Los datos no se cederán a terceros, salvo obligación legal o proveedores de servicios estrictamente necesarios (como Cal.com) bajo un contrato de encargo de tratamiento que garantiza la seguridad de sus datos.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 6 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Fingerprint className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">6. Tus derechos</h2>
                        </div>
                        <p className="leading-relaxed">
                            Usted puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad enviando un correo electrónico a <span className="text-[#00FF41]">guillem@iautomationlabs.com</span> con el asunto "Protección de datos", adjuntando una copia de su DNI. Asimismo, tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es) si considera que sus derechos no han sido debidamente atendidos.
                        </p>
                    </section>

                    <div className="h-px bg-zinc-800 w-full" />

                    {/* Section 7 */}
                    <section className="space-y-4">
                        <div className="flex items-center gap-3 text-white">
                            <Lock className="text-[#00FF41] w-6 h-6" />
                            <h2 className="text-2xl font-bold">7. Seguridad</h2>
                        </div>
                        <p className="leading-relaxed">
                            Se aplican las medidas técnicas y organizativas adecuadas para garantizar la seguridad de sus datos de carácter personal y evitar su alteración, pérdida, tratamiento o acceso no autorizado.
                        </p>
                    </section>
                </div>


            </div>
        </main>
    );
}
