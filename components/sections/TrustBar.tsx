"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const logos = [
    { name: "Deleitas", src: "/logo-deleitas.svg" },
    { name: "LTDB", src: "/logo-ltdb.svg" },
    { name: "Martin Sanchez", src: "/logo-martin-v2.jpg" },
    { name: "Servei Seguretat", src: "/logo-servei.png" },
];

export default function TrustBar() {
    // Duplicate logos for seamless loop
    const displayLogos = [...logos, ...logos, ...logos, ...logos];

    return (
        <section className="py-12 bg-zinc-950/50 border-y border-white/5 overflow-hidden">
            <div className="container mx-auto px-4 mb-8 text-center">
                <p className="text-zinc-500 font-sans text-sm font-medium tracking-widest uppercase">
                    Empresas que ya escalan con nuestra tecnología
                </p>
            </div>

            <div className="relative flex overflow-hidden">
                <motion.div
                    className="flex items-center gap-16 md:gap-24 px-4"
                    animate={{
                        x: [0, -1035], // Adjust based on content width
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30,
                            ease: "linear",
                        },
                    }}
                >
                    {displayLogos.map((logo, index) => (
                        <div key={index} className="flex-shrink-0 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                            <div className="relative h-8 md:h-12 w-32 md:w-48">
                                <Image
                                    src={logo.src}
                                    alt={`Logo ${logo.name}`}
                                    fill
                                    className="object-contain"
                                    priority={index < 4}
                                    style={{
                                        filter: logo.src.includes('.jpg') ? 'invert(1) brightness(2)' : 'brightness(0) invert(1)'
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Fade overlays for smooth edges */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10" />
            </div>
        </section>
    );
}
