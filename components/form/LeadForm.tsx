"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, Zap, Loader2, Trophy, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

type FormData = {
    // Phase 1
    name: string;
    email: string;
    company: string;
    phone: string;
    // Phase 2
    teamSize: string;
    sector: string;
    sectorOther?: string;
    toolsSales: string;
    toolsOps: string;
    toolsComm: string;
    toolsMkt: string;
    targetProcess: string;
    bottleneck: string;
    budget: string;
    urgency: string;
};

const sectors = [
    { id: "services", label: "Servicios", icon: "💼" },
    { id: "marketing", label: "Agencia", icon: "🚀" },
    { id: "ecommerce", label: "E-commerce", icon: "🛒" },
    { id: "tech", label: "Tech/SaaS", icon: "💻" },
    { id: "realestate", label: "Inmobiliaria", icon: "🏠" },
    { id: "health", label: "Salud", icon: "🏥" },
    { id: "legal", label: "Legal", icon: "⚖️" },
    { id: "other", label: "Otro", icon: "🌐" },
];

const budgetRanges = [
    "Menos de 100€",
    "100€ - 250€",
    "250€ - 500€",
    "500€ - 1.000€",
    "Más de 1.000€"
];

const WEBHOOK_URL = "https://n8n.pruebas.iautomationlabs.com/webhook/741ce75a-ccb2-4b73-a832-a7466112921c";

export default function LeadForm({ onClose }: { onClose: () => void }) {
    const [phase, setPhase] = useState<1 | 2>(1);
    const [step, setStep] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isDone, setIsDone] = useState(false);

    const { register, handleSubmit, watch, trigger, formState: { errors } } = useForm<FormData>({
        reValidateMode: "onChange"
    });

    const selectedSector = watch("sector");
    const selectedTeam = watch("teamSize");
    const selectedProcess = watch("targetProcess");
    const selectedUrgency = watch("urgency");
    const selectedBudget = watch("budget");

    const onSubmitCapture = async () => {
        const isValid = await trigger(["name", "email", "company", "phone"]);
        if (isValid) setPhase(2);
    };

    const onFinalSubmit = async (data: FormData) => {
        const isValid = await trigger(["budget", "urgency"]);
        if (!isValid) return;

        setIsProcessing(true);

        try {
            await fetch(WEBHOOK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            await new Promise((resolve) => setTimeout(resolve, 2500));
        } catch (error) {
            console.error("Webhook failed", error);
        } finally {
            setIsProcessing(false);
            setIsDone(true);
        }
    };

    const validateStep = async () => {
        let fieldsToValidate: (keyof FormData)[] = [];
        if (step === 1) fieldsToValidate = ["teamSize", "sector"];
        else if (step === 2) fieldsToValidate = ["toolsSales", "toolsOps", "toolsComm", "toolsMkt"];
        else if (step === 3) fieldsToValidate = ["targetProcess"];

        const isValid = await trigger(fieldsToValidate);
        if (isValid) {
            setStep((prev) => Math.min(prev + 1, 4));
        }
    };

    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

    if (isDone) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center p-8 text-center space-y-6 min-h-[500px]"
            >
                <div className="w-20 h-20 bg-neon-green/10 rounded-full flex items-center justify-center mb-4">
                    <Trophy className="w-10 h-10 text-neon-green" />
                </div>
                <h2 className="text-3xl font-bold text-white font-display">¡Solicitud enviada!</h2>
                <div className="space-y-4 max-w-sm mx-auto">
                    <p className="text-xl text-secondary-gray">
                        Gracias, {watch("name")}. Estás a un paso de <span className="text-neon-green font-bold">transformar tu negocio</span>.
                    </p>
                </div>
                <button
                    onClick={onClose}
                    className="px-10 py-4 bg-neon-green text-black font-black text-xs tracking-widest rounded-xl mt-6 hover:shadow-[0_0_30px_#00FF87] hover:scale-105 transition-all active:scale-95"
                >
                    Cerrar
                </button>
            </motion.div>
        );
    }

    if (isProcessing) {
        return (
            <div className="flex flex-col items-center justify-center h-96 text-center space-y-8">
                <div className="relative">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    >
                        <Loader2 className="w-20 h-20 text-neon-green opacity-20" />
                    </motion.div>
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        animate={{ scale: [0.8, 1.1, 0.8] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        <Cpu className="w-8 h-8 text-neon-green" />
                    </motion.div>
                </div>
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white tracking-widest uppercase font-display">ANALIZANDO DATOS</h3>
                    <div className="flex gap-1 justify-center">
                        {[0, 1, 2].map(i => (
                            <motion.div
                                key={i}
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                                className="w-2 h-2 bg-neon-green rounded-full shadow-[0_0_5px_#00FF41]"
                            />
                        ))}
                    </div>
                    <p className="text-secondary-gray text-sm italic">Procesando tu diagnóstico personalizado...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full font-sans max-w-xl mx-auto bg-zinc-900/50 rounded-3xl overflow-hidden border-[0.5px] border-zinc-800 backdrop-blur-xl shadow-2xl">
            <AnimatePresence mode="wait">
                {phase === 1 ? (
                    <motion.div
                        key="phase1"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="p-8 space-y-8"
                    >
                        <div className="space-y-2 text-center md:text-left">
                            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                                Solicita tu <span className="text-[#00FF41]">Solución IA</span>
                            </h2>
                            <p className="text-zinc-400 font-sans leading-relaxed text-sm">Cuéntanos sobre tu empresa para empezar el diagnóstico.</p>
                        </div>

                        <form className="space-y-4 text-left">
                            <div className="space-y-4">
                                <input
                                    {...register("name", { required: true })}
                                    placeholder="Nombre *"
                                    className={cn(
                                        "w-full bg-white/5 border rounded-xl p-4 text-white focus:border-neon-green focus:ring-1 focus:ring-neon-green focus:bg-white/10 outline-none transition-all placeholder:text-white/20",
                                        errors.name ? "border-red-500/50" : "border-white/10"
                                    )}
                                />
                                <input
                                    {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                                    placeholder="Email Corporativo *"
                                    type="email"
                                    className={cn(
                                        "w-full bg-white/5 border rounded-xl p-4 text-white focus:border-neon-green focus:ring-1 focus:ring-neon-green focus:bg-white/10 outline-none transition-all placeholder:text-white/20",
                                        errors.email ? "border-red-500/50" : "border-white/10"
                                    )}
                                />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        {...register("company", { required: true })}
                                        placeholder="Empresa *"
                                        className={cn(
                                            "w-full bg-white/5 border rounded-xl p-4 text-white focus:border-neon-green focus:ring-1 focus:ring-neon-green focus:bg-white/10 outline-none transition-all placeholder:text-white/20",
                                            errors.company ? "border-red-500/50" : "border-white/10"
                                        )}
                                    />
                                    <input
                                        {...register("phone", { required: true })}
                                        placeholder="Teléfono móvil *"
                                        type="tel"
                                        className={cn(
                                            "w-full bg-white/5 border rounded-xl p-4 text-white focus:border-neon-green focus:ring-1 focus:ring-neon-green focus:bg-white/10 outline-none transition-all placeholder:text-white/20",
                                            errors.phone ? "border-red-500/50" : "border-white/10"
                                        )}
                                    />
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={onSubmitCapture}
                                className="w-full py-5 bg-[#00FF41] text-black font-sans font-black text-sm tracking-[0.2em] rounded-xl hover:shadow-[0_0_40px_rgba(0,255,65,0.6)] transition-all flex items-center justify-center gap-3 mt-6 group active:scale-[0.98]"
                            >
                                Empezar diagnóstico
                                <Zap className="w-5 h-5 fill-current group-hover:scale-125 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="phase2"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-8 flex flex-col min-h-[550px]"
                    >
                        <div className="mb-10 relative h-1.5 bg-white/5 rounded-full overflow-visible">
                            <motion.div
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-transparent via-neon-green to-neon-green rounded-full"
                                initial={{ width: 0 }}
                                animate={{ width: `${(step / 4) * 100}%` }}
                                transition={{ duration: 0.8, ease: "circOut" }}
                            >
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_15px_#00FF87,0_0_30px_#00FF87]" />
                            </motion.div>
                        </div>

                        <div className="flex-grow text-left">
                            <AnimatePresence mode="wait">
                                {step === 1 && (
                                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                                        <div className="text-center space-y-2">
                                            <h3 className="text-2xl font-bold font-display tracking-tight text-white">Tu Estructura</h3>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold text-neon-green uppercase tracking-[0.2em]">Equipo *</label>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                                {["1-3", "3-10", "11-50", "+50"].map((opt) => (
                                                    <label key={opt} className={cn(
                                                        "cursor-pointer border rounded-xl p-3 text-center transition-all bg-white/5 hover:border-[#00FF41]/50",
                                                        selectedTeam === opt ? "bg-neon-green/10 border-neon-green text-neon-green shadow-glow-neon" : errors.teamSize ? "border-red-500/50" : "border-white/10"
                                                    )}>
                                                        <input type="radio" value={opt} {...register("teamSize", { required: true })} className="hidden" />
                                                        <span className="font-bold text-base tracking-tighter">{opt}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-[10px] font-bold text-neon-green uppercase tracking-[0.2em]">Vertical de Negocio *</label>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                                {sectors.map((sec) => (
                                                    <label key={sec.id} className={cn(
                                                        "cursor-pointer border rounded-xl p-2 flex flex-col items-center gap-2 transition-all h-24 justify-center bg-white/5 hover:border-[#00FF41]/50",
                                                        selectedSector === sec.id ? "bg-neon-green text-black border-neon-green font-bold shadow-glow-neon" : errors.sector ? "border-red-500/50" : "border-white/10"
                                                    )}>
                                                        <input type="radio" value={sec.id} {...register("sector", { required: true })} className="hidden" />
                                                        <span className="text-3xl">{sec.icon}</span>
                                                        <span className={cn(
                                                            "text-[11px] uppercase font-black text-center leading-tight tracking-wider transition-colors",
                                                            selectedSector === sec.id ? "text-black" : "text-white"
                                                        )}>{sec.label}</span>
                                                    </label>
                                                ))}
                                            </div>
                                            {selectedSector === "other" && (
                                                <input {...register("sectorOther")} placeholder="Describe tu sector..." className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-neon-green focus:ring-1 focus:ring-neon-green outline-none mt-2 transition-all" />
                                            )}
                                        </div>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                                        <div className="text-center space-y-2">
                                            <h3 className="text-2xl font-bold text-white tracking-tight">Ecosistema Tecnológico</h3>
                                        </div>

                                        <div className="space-y-8 overflow-y-auto max-h-[380px] pr-2 custom-scrollbar">
                                            {[
                                                { title: "CRM", name: "toolsSales", list: ["Hubspot", "Salesforce", "Pipedrive", "Zoho", "Otro"] },
                                                { title: "Gestión", name: "toolsOps", list: ["Notion", "Asana", "Trello", "Monday", "Otro"] },
                                                { title: "Comms", name: "toolsComm", list: ["Slack", "Teams", "WhatsApp", "Discord", "Otro"] },
                                                { title: "Marketing", name: "toolsMkt", list: ["Mailchimp", "Brevo", "Klaviyo", "ActiveCampaign", "Otro"] },
                                            ].map((cat) => {
                                                const hasCatError = !!errors[cat.name as keyof FormData];
                                                return (
                                                    <div key={cat.title} className="space-y-3">
                                                        <label className="text-[11px] font-black text-white/50 uppercase tracking-[0.25em]">{cat.title} *</label>
                                                        <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
                                                            {cat.list.map((tool) => {
                                                                const isSelected = watch(cat.name as any) === tool;
                                                                return (
                                                                    <label key={tool} className={cn(
                                                                        "cursor-pointer border rounded-full px-3 py-1.5 text-[11px] transition-all bg-white/5 hover:border-[#00FF41]/40 flex-shrink-0",
                                                                        isSelected ? "bg-neon-green text-black border-neon-green font-bold shadow-glow-neon" : hasCatError ? "border-red-500/50" : "border-white/10"
                                                                    )}>
                                                                        <input type="radio" value={tool} {...register(cat.name as any, { required: true })} className="hidden" />
                                                                        {tool}
                                                                    </label>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                                        <div className="text-center space-y-2">
                                            <h3 className="text-2xl font-bold font-display tracking-tight text-white">Enfoque de Impacto</h3>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-[10px] font-bold text-neon-green uppercase tracking-widest">Tipo de Solución IA *</label>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {[
                                                    { id: "agente", label: "Agente Autónomo", icon: "🤖" },
                                                    { id: "saas", label: "SaaS AI a Medida", icon: "🚀" },
                                                    { id: "automatizacion", label: "Automatización", icon: "⚡" },
                                                    { id: "atencion", label: "Atención Cliente", icon: "💬" },
                                                ].map((proc) => (
                                                    <label key={proc.id} className={cn(
                                                        "cursor-pointer border rounded-xl p-4 flex items-center gap-3 transition-all bg-white/5 hover:border-[#00FF41]/30",
                                                        selectedProcess === proc.id ? "bg-neon-green/10 border-neon-green shadow-glow-neon" : errors.targetProcess ? "border-red-500/50" : "border-white/10"
                                                    )}>
                                                        <input type="radio" value={proc.id} {...register("targetProcess", { required: true })} className="hidden" />
                                                        <span className="text-xl">{proc.icon}</span>
                                                        <span className="font-bold text-sm text-white">{proc.label}</span>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Cuello de Botella (Opcional)</label>
                                            <textarea
                                                {...register("bottleneck")}
                                                placeholder="Dinos qué te frena actualmente..."
                                                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-neon-green focus:ring-1 focus:ring-neon-green outline-none h-24 resize-none text-sm transition-all"
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                {step === 4 && (
                                    <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                                        <div className="text-center space-y-2">
                                            <h3 className="text-2xl font-bold font-display tracking-tight text-white">Capacidad de Inversión</h3>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-[10px] font-bold text-neon-green uppercase tracking-widest">Inversión Mensual Aproximada *</label>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                {budgetRanges.map((val) => (
                                                    <label key={val} className={cn(
                                                        "cursor-pointer border rounded-xl p-4 text-center transition-all text-sm font-bold bg-white/5 hover:border-[#00FF41]/30",
                                                        selectedBudget === val ? "bg-neon-green/10 border-neon-green text-neon-green shadow-glow-neon" : errors.budget ? "border-red-500/50" : "border-white/10"
                                                    )}>
                                                        <input type="radio" value={val} {...register("budget", { required: true })} className="hidden" />
                                                        {val}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <label className="text-[10px] font-bold text-neon-green uppercase tracking-widest">Sentido de Urgencia *</label>
                                            <div className="flex gap-3">
                                                {["BAJA", "MEDIA", "URGENTE"].map((u) => (
                                                    <label key={u} className={cn(
                                                        "flex-1 cursor-pointer border rounded-xl p-4 text-center transition-all text-xs font-black uppercase tracking-widest",
                                                        selectedUrgency === u ? "bg-neon-green text-black border-neon-green shadow-glow-neon" : errors.urgency ? "border-red-500/50" : "bg-white/5 border-white/10 text-white/40 hover:border-[#00FF41]/30"
                                                    )}>
                                                        <input type="radio" value={u} {...register("urgency", { required: true })} className="hidden" />
                                                        {u}
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="mt-8 flex items-center justify-between pt-6 border-t border-white/5">
                            <button
                                type="button"
                                onClick={prevStep}
                                disabled={step === 1}
                                className={cn(
                                    "flex items-center gap-2 text-secondary-gray hover:text-white transition-colors text-[10px] font-black tracking-[0.3em]",
                                    step === 1 && "opacity-0 pointer-events-none"
                                )}
                            >
                                <ChevronLeft size={14} />
                                Atrás
                            </button>

                            <button
                                type="button"
                                onClick={step === 4 ? handleSubmit(onFinalSubmit) : validateStep}
                                className="px-10 py-5 bg-[#00FF41] text-black font-sans font-black text-[12px] tracking-[0.25em] rounded-xl hover:shadow-[0_0_50px_rgba(0,255,65,0.7)] hover:scale-[1.02] transition-all flex items-center gap-3 active:scale-95"
                            >
                                {step === 4 ? (
                                    <>Enviar solicitud <ArrowRight className="w-5 h-5" /></>
                                ) : (
                                    <>Siguiente fase <ArrowRight className="w-5 h-5" /></>
                                )}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
