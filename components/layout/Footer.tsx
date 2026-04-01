"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Linkedin, Twitter, Instagram } from "lucide-react";

export default function Footer() {
    const pathname = usePathname();
    return (
        <footer className="bg-zinc-950 border-t-2 border-[#00FF41]/20 pt-16 relative overflow-hidden font-sans">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-12 md:gap-16 pb-12">

                <div className="flex flex-col md:w-1/3">
                    <Link href="/" className="group inline-block -ml-2 h-12 relative overflow-visible">
                        <Image
                            src="/logo.svg"
                            alt="iAutomation Labs"
                            width={600}
                            height={150}
                            className="h-32 md:h-64 w-auto absolute top-1/2 -translate-y-1/2 left-0 transition-all duration-300 group-hover:opacity-80 object-contain object-left"
                        />
                    </Link>
                    <p className="font-sans leading-relaxed text-zinc-400 text-base max-w-sm mt-8">
                        Agencia de automatización con IA para PYMEs que quieren escalar de forma inteligente, eficiente y sin añadir caos estructural.
                    </p>
                </div>

                {/* Links */}
                <div className="flex flex-col gap-4">
                    <h4 className="font-bold text-white mb-2 text-lg">Empresa</h4>
                    <Link
                        href={pathname === "/" ? "#soluciones" : "/#soluciones"}
                        onClick={(e) => {
                            if (pathname === "/") {
                                e.preventDefault();
                                const element = document.getElementById('soluciones');
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth' });
                                }
                            }
                        }}
                        className="text-zinc-400 text-base hover:text-[#00FF41] hover:translate-x-1 transition-all"
                    >
                        Soluciones
                    </Link>
                    <Link
                        href={pathname === "/" ? "#metodologia" : "/#metodologia"}
                        onClick={(e) => {
                            if (pathname === "/") {
                                e.preventDefault();
                                const element = document.getElementById('metodologia');
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth' });
                                }
                            }
                        }}
                        className="text-zinc-400 text-base hover:text-[#00FF41] hover:translate-x-1 transition-all"
                    >
                        Metodología
                    </Link>
                    <Link
                        href={pathname === "/" ? "#casos-de-exito" : "/#casos-de-exito"}
                        onClick={(e) => {
                            if (pathname === "/") {
                                e.preventDefault();
                                const element = document.getElementById('casos-de-exito');
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth' });
                                }
                            }
                        }}
                        className="text-zinc-400 text-base hover:text-[#00FF41] hover:translate-x-1 transition-all"
                    >
                        Casos de Éxito
                    </Link>
                </div>

                {/* Legal */}
                <div className="flex flex-col gap-4">
                    <h4 className="font-bold text-white mb-2 text-lg">Legal</h4>
                    <Link href="/aviso-legal" className="text-zinc-400 text-base hover:text-[#00FF41] hover:translate-x-1 transition-all">Aviso Legal</Link>
                    <Link href="/politica-de-privacidad" className="text-zinc-400 text-base hover:text-[#00FF41] hover:translate-x-1 transition-all">Política de Privacidad</Link>
                    <Link href="/politica-de-cookies" className="text-zinc-400 text-base hover:text-[#00FF41] hover:translate-x-1 transition-all">Política de Cookies</Link>
                </div>

                {/* Contact */}
                <div className="flex flex-col gap-4">
                    <h4 className="font-bold text-white mb-2 text-lg">Contacto</h4>
                    <a href="mailto:info@iautomationlabs.com" className="flex items-center gap-3 text-zinc-400 text-base hover:text-[#00FF41] transition-colors group">
                        <Mail size={18} className="group-hover:scale-110 transition-transform" />
                        info@iautomationlabs.com
                    </a>
                    <div className="flex items-center gap-3 text-zinc-400 text-base">
                        <MapPin size={18} />
                        Barcelona, España
                    </div>
                    
                    {/* Socials */}
                    <div className="flex items-center gap-4 mt-4">
                        <a href="https://www.linkedin.com/in/guillemvillalta" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-[#00FF41] hover:border-[#00FF41]/50 hover:bg-[#00FF41]/5 transition-all">
                            <Linkedin size={20} />
                        </a>
                        <a href="https://www.instagram.com/guillemvillalta?igsh=MXQyaGYxdG5kYzBkbg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-[#00FF41] hover:border-[#00FF41]/50 hover:bg-[#00FF41]/5 transition-all">
                            <Instagram size={20} />
                        </a>
                    </div>
                </div>

            </div>

            {/* Copyright Bar */}
            <div className="bg-black border-t border-zinc-800 py-6 text-zinc-500">
                <div className="container mx-auto px-4 text-center text-sm font-sans flex flex-col items-center justify-center gap-2">
                    <span>© {new Date().getFullYear()} iAutomation Labs. Todos los derechos reservados.</span>
                </div>
            </div>
        </footer>
    );
}
