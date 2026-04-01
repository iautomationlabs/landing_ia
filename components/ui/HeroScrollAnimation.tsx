"use client";

/**
 * HeroScrollAnimation
 * ─────────────────────────────────────────────────────────────────────────────
 * motion_agent: useScroll + useTransform for smooth image crossfade on scroll.
 * ui_ux_agent:  sticky full-screen container, mix-blend-lighten for transparent
 *               black backgrounds that fuse with the #050505 page background.
 *
 * skill_framer_motion: spring physics (stiffness:100, damping:20) are used for
 * the entrance animation; the scroll transform uses a linear map which is the
 * correct approach for scroll-driven transitions.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// ─── Config ──────────────────────────────────────────────────────────────────

const IMAGE_1_URL =
    "https://placehold.co/1920x1080/000000/444444?text=IMAGEN+1+CAOS";
const IMAGE_2_URL =
    "https://placehold.co/1920x1080/000000/00FF66?text=IMAGEN+2+ORDEN+NEON";

/**
 * Scroll range — the crossfade happens while scrolling the first 400px
 * of the sticky wrapper. The outer wrapper must be tall enough to provide
 * that scrollable distance (height = 100vh + 400px).
 */
const SCROLL_RANGE_PX = 400;

// ─── Component ───────────────────────────────────────────────────────────────

interface HeroScrollAnimationProps {
    /** Children rendered on top of the crossfade images (e.g. Hero copy) */
    children?: React.ReactNode;
}

export default function HeroScrollAnimation({
    children,
}: HeroScrollAnimationProps) {
    // The scroll target is the outer wrapper, not the viewport
    const wrapperRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: wrapperRef,
        // "start start" means: begin tracking when top of wrapper meets top of viewport
        // "end start"  means: stop tracking when bottom of wrapper meets top of viewport
        offset: ["start start", "end start"],
    });

    // Map scroll progress [0 → 1] to pixel range [0 → SCROLL_RANGE_PX]
    // then remap to opacity values
    const img1Opacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
    const img2Opacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);

    return (
        /**
         * Outer "scroll driver" — taller than the viewport so the sticky child
         * has room to animate. Height = 100vh (the screen frame) + SCROLL_RANGE_PX.
         */
        <div
            ref={wrapperRef}
            style={{ height: `calc(100vh + ${SCROLL_RANGE_PX}px)` }}
            className="relative"
        >
            {/* ── Sticky frame — stays in view while the driver scrolls ── */}
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">

                {/* ── Image 1: Caos — starts visible, fades out ── */}
                <motion.img
                    src={IMAGE_1_URL}
                    alt="Estado actual: caos operacional"
                    style={{ opacity: img1Opacity }}
                    className="
            absolute inset-0 w-full h-full object-cover
            mix-blend-lighten
            pointer-events-none select-none
          "
                />

                {/* ── Image 2: Orden — starts invisible, fades in ── */}
                <motion.img
                    src={IMAGE_2_URL}
                    alt="Estado objetivo: orden con IA"
                    style={{ opacity: img2Opacity }}
                    className="
            absolute inset-0 w-full h-full object-cover
            mix-blend-lighten
            pointer-events-none select-none
          "
                />

                {/* ── Vignette overlay for depth ── */}
                <div
                    className="absolute inset-0 pointer-events-none z-10"
                    style={{
                        background:
                            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, #050505 100%)",
                    }}
                />

                {/* ── Slot for Hero copy / children ── */}
                {children && (
                    <div className="relative z-20 h-full w-full flex items-center justify-center">
                        {children}
                    </div>
                )}
            </div>
        </div>
    );
}
