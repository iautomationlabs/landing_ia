"use client";

import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-carbon-black border-t border-white/10 py-12 text-secondary-gray relative overflow-hidden">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-8">

                {/* Brand */}
                <div>
                    <Link href="/" className="flex items-center gap-2 mb-4 group">
                        <div className="w-8 h-8 rounded bg-neon-green/10 flex items-center justify-center border border-neon-green/50">
                            <span className="text-neon-green font-mono font-bold text-xl">i</span>
                        </div>
                        <span className="text-xl font-bold font-display tracking-tight text-white group-hover:text-neon-green transition-colors">
                            iAutomation Labs
                        </span>
                    </Link>
                    <p className="max-w-xs text-sm">
                        Agencia de automatización con IA para PYMEs que quieren escalar sin añadir caos.
                    </p>
                </div>

                {/* Links */}
                <div className="flex flex-col gap-2">
                    <h4 className="font-bold text-white mb-2">Empresa</h4>
                    <Link href="#servicios" className="hover:text-neon-green transition-colors text-sm">Servicios</Link>
                    <Link href="#como-trabajamos" className="hover:text-neon-green transition-colors text-sm">Cómo trabajamos</Link>
                    <Link href="#contacto" className="hover:text-neon-green transition-colors text-sm">Contacto</Link>
                </div>

                {/* Contact */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-bold text-white mb-2">Contacto</h4>
                    <a href="mailto:hola@iautomationlabs.com" className="flex items-center gap-2 hover:text-neon-green transition-colors text-sm">
                        <Mail size={16} />
                        hola@iautomationlabs.com
                    </a>
                    <div className="flex items-center gap-2 text-sm">
                        <MapPin size={16} />
                        Barcelona, España
                    </div>
                </div>

            </div>

            <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-500">
                © {new Date().getFullYear()} iAutomation Labs. Todos los derechos reservados.
            </div>
        </footer>
    );
}
