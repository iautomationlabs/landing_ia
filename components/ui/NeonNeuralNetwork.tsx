"use client";

import { useEffect, useRef } from "react";

/**
 * NeonNeuralNetwork
 * ─────────────────────────────────────────────────────────────────────────────
 * motion_agent: HTML5 Canvas interactivo que simula una red neuronal.
 * ui_ux_agent: Estética geométrica estricta, color verde neón intenso (#00FF66).
 * Visibilidad alta con opacidad base de 0.5 - 0.6.
 * Interactividad: el ratón repele nodos y aumenta al 100% la opacidad de 
 * las conexiones cercanas.
 * ─────────────────────────────────────────────────────────────────────────────
 */

class Node {
    x: number;
    y: number;
    vx: number;
    vy: number;
    baseX: number;
    baseY: number;
    radius: number;

    constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.baseX = this.x;
        this.baseY = this.y;
        this.radius = Math.random() * 1.5 + 1.0; // Nodos pequeños a medianos
    }

    update(width: number, height: number, mouse: { x: number | null; y: number | null }) {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction: Sustained Magnetic Attraction
        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const attractionRadius = 200; // Increased radius for interaction

            if (distance < attractionRadius) {
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                // Attraction force increases as it gets closer
                const force = (attractionRadius - distance) / attractionRadius;

                // Pull nodes gently towards mouse
                this.x += forceDirectionX * force * 1.5;
                this.y += forceDirectionY * force * 1.5;
            } else {
                // Return towards base smoothly if not interacting
                this.x += (this.baseX - this.x) * 0.01;
                this.y += (this.baseY - this.y) * 0.01;
            }
        } else {
            // Return towards base smoothly if mouse leaves
            this.x += (this.baseX - this.x) * 0.01;
            this.y += (this.baseY - this.y) * 0.01;
        }
    }

    draw(ctx: CanvasRenderingContext2D, mouse: { x: number | null; y: number | null }) {
        let opacity = 0.35; // Base visible but subtle opacity
        let drawRadius = this.radius;

        // Interactive focus glow (WOW effect)
        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 200) {
                opacity = 1.0; // Intense neon green
                drawRadius = this.radius * 2.0; // Noticeable grow
            }
        }

        ctx.beginPath();
        ctx.arc(this.x, this.y, drawRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 102, ${opacity})`;
        ctx.fill();
    }
}

export default function NeonNeuralNetwork() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let nodes: Node[] = [];
        const mouse = { x: null as number | null, y: null as number | null };

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initNodes();
        };

        const initNodes = () => {
            nodes = [];
            const numNodes = 90; // Density increased
            for (let i = 0; i < numNodes; i++) {
                nodes.push(new Node(canvas.width, canvas.height));
            }
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update and draw nodes
            nodes.forEach((node) => {
                node.update(canvas.width, canvas.height, mouse);
            });

            // Draw connections
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const maxDistance = 150;

                    if (distance < maxDistance) {
                        // Check distance to mouse to brighten lines
                        let isNearMouse = false;
                        if (mouse.x !== null && mouse.y !== null) {
                            const distToMouseI = Math.sqrt(Math.pow(mouse.x - nodes[i].x, 2) + Math.pow(mouse.y - nodes[i].y, 2));
                            const distToMouseJ = Math.sqrt(Math.pow(mouse.x - nodes[j].x, 2) + Math.pow(mouse.y - nodes[j].y, 2));
                            if (distToMouseI < 200 || distToMouseJ < 200) {
                                isNearMouse = true;
                            }
                        }

                        // Base visible but tranquil lines
                        let opacity = 0.35 * (1 - distance / maxDistance);
                        ctx.lineWidth = 0.8;

                        // If near mouse, intense glow, thick and vibrant
                        if (isNearMouse) {
                            opacity = 1.0 * (1 - distance / maxDistance);
                            ctx.lineWidth = 2.0;
                        }

                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.strokeStyle = `rgba(0, 255, 102, ${opacity})`;
                        ctx.stroke();
                    }
                }
            }

            // Draw nodes on top of lines
            nodes.forEach((node) => node.draw(ctx, mouse));

            animationFrameId = requestAnimationFrame(animate);
        };

        // Initialization
        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseleave", handleMouseLeave);
        resize();
        animate();

        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseleave", handleMouseLeave);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover -z-10 bg-transparent pointer-events-auto"
            style={{ display: "block" }}
        />
    );
}
