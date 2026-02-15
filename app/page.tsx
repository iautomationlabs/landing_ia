import Hero from "@/components/sections/Hero";
import ProblemSol from "@/components/sections/ProblemSol";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-carbon-black selection:bg-neon-green selection:text-black">
      <Hero />
      <ProblemSol />
      <Services />
      <Process />
      <CTA />
    </main>
  );
}
