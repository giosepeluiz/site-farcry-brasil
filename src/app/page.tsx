import HeroShowcase from "@/components/home/HeroShowcase";
import VillainsStrip from "@/components/home/VillainsStrip";
import ChaosManifesto from "@/components/home/ChaosManifesto";
import FranchiseTimeline from "@/components/home/FranchiseTimeline";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <HeroShowcase />
      <VillainsStrip />
      <ChaosManifesto />
      <FranchiseTimeline />
    </main>
  );
}
