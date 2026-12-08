"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { KineticBackdrop } from "@/components/KineticBackdrop";
import { HeroSection } from "@/components/HeroSection";
import { WhyPhysicsSection } from "@/components/WhyPhysicsSection";
import { ScientistsSection } from "@/components/ScientistsSection";
import { BreakthroughCarousel } from "@/components/BreakthroughCarousel";
import { DomainsSplitSection } from "@/components/DomainsSplitSection";
import { Formulas8Section } from "@/components/Formulas8Section";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [heroSearchQuery, setHeroSearchQuery] = useState("");

  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      <KineticBackdrop />
      <Navbar />
      <main className="relative z-10 flex-1">
        <HeroSection onQuickSearch={(q) => setHeroSearchQuery(q)} />
        <WhyPhysicsSection />
        <ScientistsSection />
        <BreakthroughCarousel />
        <DomainsSplitSection />
        <Formulas8Section
          externalQuery={heroSearchQuery}
          onClearExternalQuery={() => setHeroSearchQuery("")}
        />
      </main>
      <Footer />
    </div>
  );
}
