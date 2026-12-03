import Hero from "@/components/home/Hero";
import ProofStrip from "@/components/home/ProofStrip";
import ServicePillars from "@/components/home/ServicePillars";
import EstimatorTeaser from "@/components/home/EstimatorTeaser";
import ProcessSteps from "@/components/home/ProcessSteps";
import ReviewWall from "@/components/home/ReviewWall";
import ClosingCta from "@/components/home/ClosingCta";

export const page = {
  title: "Vatos Painting | Interior, Exterior & Cabinet Painting in Bakersfield",
  description:
    "Licensed C-33 painting crew in Bakersfield. Instant estimates, on-photo previews and 94 five-star Google reviews. Interior, exterior and cabinet painting.",
  path: "/",
};


export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProofStrip />
      <ServicePillars />
      <EstimatorTeaser />
      <ProcessSteps />
      <ReviewWall />
      <ClosingCta />
    </main>
  );
}