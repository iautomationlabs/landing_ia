"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Header() {
    const [mounted, setMounted] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        setMounted(true);
    }, []);

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    if (!mounted) return null;

    return (
        <motion.header
            className={cn(
                "fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] md:w-[90%] max-w-5xl rounded-full px-4 md:px-8 py-2 md:py-3 transition-all duration-300",
                "bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex items-center justify-between w-full h-full relative">
                {/* Logo */}
                <div
                    onClick={() => {
                        if (pathname === "/") {
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        } else {
                            router.push("/");
                        }
                    }}
                    className="flex items-center gap-2 group cursor-pointer relative h-10 w-[140px] md:w-[320px] z-20"
                >
                    <Image
                        src="/logo.svg"
                        alt="iAutomation Labs"
                        width={600}
                        height={150}
                        priority
                        className="h-16 md:h-32 lg:h-40 w-auto drop-shadow-2xl transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 absolute top-[52%] lg:top-[56%] -translate-y-1/2 left-0"
                    />
                </div>

                {/* Centered Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2 z-10 w-max">
                    {["Soluciones", "Metodología", "Casos de Éxito"].map((item) => {
                        const hash = item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
                        return (
                            <Link
                                key={item}
                                href={pathname === "/" ? `#${hash}` : `/#${hash}`}
                                onClick={(e) => {
                                    if (pathname === "/") {
                                        e.preventDefault();
                                        const element = document.getElementById(hash);
                                        if (element) {
                                            element.scrollIntoView({ behavior: 'smooth' });
                                        }
                                    }
                                }}
                                className="text-white text-sm font-medium transition-all duration-300 hover:text-[#00FF41] hover:drop-shadow-[0_0_8px_rgba(0,255,65,0.6)] whitespace-nowrap"
                            >
                                {item}
                            </Link>
                        );
                    })}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-4 z-20">
                    <div className="hidden md:flex items-center">
                        <a
                            href="#contacto"
                            className="bg-zinc-950 border border-[#00FF41] text-[#00FF41] font-semibold rounded-full px-6 py-2.5 transition-all duration-300 hover:bg-[#00FF41]/10 hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] hover:-translate-y-0.5 flex items-center justify-center gap-2 group min-w-[150px]"
                        >
                            Empezar Ahora
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 text-secondary-gray"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    className="md:hidden absolute top-[calc(100%+1rem)] left-0 right-0 bg-zinc-900/90 backdrop-blur-xl border border-white/5 rounded-3xl p-6 flex flex-col gap-4 shadow-2xl"
                >
                    {["Soluciones", "Metodología", "Casos de Éxito"].map((item) => {
                        const hash = item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
                        return (
                            <Link
                                key={item}
                                href={pathname === "/" ? `#${hash}` : `/#${hash}`}
                                className="text-lg font-medium text-zinc-400 py-2 border-b border-white/5 transition-all duration-300 hover:text-[#00FF41] hover:drop-shadow-[0_0_8px_rgba(0,255,65,0.6)]"
                                onClick={(e) => {
                                    if (pathname === "/") {
                                        setMobileMenuOpen(false);
                                        e.preventDefault();
                                        const element = document.getElementById(hash);
                                        if (element) {
                                            element.scrollIntoView({ behavior: 'smooth' });
                                        }
                                    }
                                }}
                            >
                                {item}
                            </Link>
                        );
                    })}
                    <div className="flex flex-col pt-4">
                        <a
                            href="#contacto"
                            onClick={() => { setMobileMenuOpen(false); }}
                            className="w-full justify-center bg-zinc-950 border border-[#00FF41] text-[#00FF41] font-semibold rounded-full px-6 py-2.5 transition-all duration-300 hover:bg-[#00FF41]/10 hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] hover:-translate-y-0.5 flex items-center gap-2 group"
                        >
                            Empezar Ahora
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </motion.div>
            )}
        </motion.header>
    );
}
