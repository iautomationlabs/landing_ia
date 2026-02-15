"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useModal } from "@/components/modal-context";

export default function Header() {
    const { theme, setTheme, resolvedTheme } = useTheme();
    const { openModal } = useModal();
    const [mounted, setMounted] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();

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
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                isScrolled && "bg-white/80 dark:bg-carbon-black/80 backdrop-blur-md border-gray-200 dark:border-white/5 shadow-sm dark:shadow-none py-4",
                !isScrolled && "py-6 bg-transparent"
            )}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded bg-neon-green/10 flex items-center justify-center border border-neon-green/50 group-hover:shadow-[0_0_15px_rgba(0,255,136,0.5)] transition-shadow">
                        <span className="text-neon-green font-mono font-bold text-xl">i</span>
                    </div>
                    <span className="text-xl font-bold font-display tracking-tight text-carbon-black dark:text-white group-hover:text-neon-green transition-colors">
                        iAutomation Labs
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {["Servicios", "Cómo trabajamos", "Contacto"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase().replace(" ", "-")}`}
                            className="text-sm font-medium text-[#1a1a1a] dark:text-white hover:text-neon-green transition-colors relative group"
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-green transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    {/* Theme Toggle */}
                    <button

                        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-secondary-gray hover:text-neon-green cursor-pointer z-50 relative"
                        aria-label="Toggle theme"
                        suppressHydrationWarning
                    >
                        {mounted && (resolvedTheme === "dark" ? <Sun size={20} /> : <Moon size={20} />)}
                    </button>

                    {/* CTA */}
                    <button
                        onClick={openModal}
                        className="group relative px-6 py-3 bg-transparent border-2 border-neon-green text-green-700 dark:text-neon-green font-black uppercase text-[12px] tracking-widest rounded-xl hover:text-black transition-colors duration-300 overflow-hidden active:scale-95"
                    >
                        <span className="absolute inset-0 w-0 bg-neon-green transition-all duration-300 ease-out group-hover:w-full" />
                        <span className="relative z-10">Empezar ahora</span>
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-secondary-gray"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-carbon-black/95 backdrop-blur-xl border-b border-white/5 absolute top-full left-0 right-0 p-4 flex flex-col gap-4"
                >
                    {["Servicios", "Cómo trabajamos", "Contacto"].map((item) => (
                        <Link
                            key={item}
                            href="#"
                            className="text-lg font-medium text-secondary-gray hover:text-neon-green py-2 border-b border-white/5"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {item}
                        </Link>
                    ))}
                    <div className="flex items-center justify-between pt-4">
                        <button
                            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                            className="flex items-center gap-2 text-secondary-gray cursor-pointer"
                            suppressHydrationWarning
                        >
                            {mounted && (resolvedTheme === "dark" ? <><Sun size={20} /> Light Mode</> : <><Moon size={20} /> Dark Mode</>)}
                        </button>
                        <button
                            onClick={() => { openModal(); setMobileMenuOpen(false); }}
                            className="px-6 py-3 bg-[#00ff88] text-black font-black uppercase text-[12px] tracking-widest rounded-xl active:scale-95"
                        >
                            Empezar ahora
                        </button>
                    </div>
                </motion.div>
            )}
        </motion.header>
    );
}
