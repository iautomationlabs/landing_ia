import Hero from "@/components/sections/Hero";
import NeonNeuralNetwork from "@/components/ui/NeonNeuralNetwork";
import ProblemSol from "@/components/sections/ProblemSol";
import Services from "@/components/sections/Services";
import PremiumServices from "@/components/sections/PremiumServices";
import Process from "@/components/sections/Process";
import TrustBar from "@/components/sections/TrustBar";

import CasosExito2 from "@/components/sections/CasosExito2";
import CTA from "@/components/sections/CTA";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] selection:bg-neon-green selection:text-black">
      <NeonNeuralNetwork />
      <Hero />
      <TrustBar />

      <ProblemSol />
      <Services />
      <PremiumServices />
      <Process />

      <CasosExito2 />
      <FAQ />
      <CTA />
    </main>
  );
}
