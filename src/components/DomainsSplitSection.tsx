"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PHYSICS_DOMAINS } from "@/data/physics";
import { KineticSectionCard } from "@/components/KineticSectionCard";

export function DomainsSplitSection() {
  const [activeId, setActiveId] = useState(PHYSICS_DOMAINS[0].id);
  const active =
    PHYSICS_DOMAINS.find((d) => d.id === activeId) ?? PHYSICS_DOMAINS[0];

  return (
    <section id="domains" className="relative py-10 sm:py-16">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <KineticSectionCard direction="left" maxTilt={3.6}>
          <div className="grid overflow-hidden rounded-[28px] border border-black/15 shadow-[0_40px_100px_-24px_rgba(0,0,0,0.5)] lg:grid-cols-2">
            {/* Left vibrant visual + dynamic physics spotlight */}
            <div className="relative min-h-[440px] sm:min-h-[540px] overflow-hidden bg-[#1D1E1C]">
              <Image
                key={active.image}
                src={active.image}
                alt={active.label}
                width={900}
                height={900}
                className="animate-panel-swap absolute inset-0 h-full w-full object-cover opacity-85"
              />
              <div
                className="absolute inset-0 transition-colors duration-500"
                style={{
                  background: `linear-gradient(180deg, rgba(16,17,16,0.22) 0%, rgba(16,17,16,0.88) 72%, rgba(16,17,16,0.97) 100%)`,
                }}
              />

              <div
                key={active.id}
                className="animate-panel-swap relative z-10 flex h-full flex-col justify-between p-6 sm:p-10 text-white"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/25 bg-black/40 px-3 py-1 font-tech text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                    {active.eyebrow}
                  </span>
                  <span
                    className="rounded-full px-3 py-1 font-tech text-xs font-semibold text-[#111211] transition-transform duration-300"
                    style={{ backgroundColor: active.accentColor }}
                  >
                    {active.formulaPreview}
                  </span>
                </div>

                <div className="mt-16">
                  <h3 className="font-editorial text-2xl sm:text-3xl leading-snug text-white">
                    {active.headline}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#D8D8D2]">
                    {active.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {active.examples.map((ex) => (
                      <span
                        key={ex}
                        className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] text-white/90 backdrop-blur-sm"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pure Black Interactive List matching frame 3 & 4 */}
            <div className="flex flex-col justify-between bg-[#101110] p-6 sm:p-12 text-white">
              <div>
                <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#7D7E79]">
                  ГДЕ РАБОТАЕТ ФИЗИКА
                </p>

                <div className="mt-8 flex flex-col gap-2">
                  {PHYSICS_DOMAINS.map((domain) => {
                    const isActive = domain.id === active.id;
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        onMouseEnter={() => setActiveId(domain.id)}
                        onClick={() => setActiveId(domain.id)}
                        className={`group flex items-center justify-between py-2 text-left transition-all duration-300 ${
                          isActive
                            ? "text-white translate-x-2"
                            : "text-[#545552] hover:text-[#A4A5A0]"
                        }`}
                      >
                        <span className="font-editorial text-2xl sm:text-3xl lg:text-[34px] leading-tight tracking-tight">
                          {domain.label}
                        </span>
                        <ArrowUpRight
                          className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                            isActive
                              ? "opacity-100 translate-x-0 text-[#E2F63B]"
                              : "opacity-0 -translate-x-2 group-hover:opacity-60 group-hover:translate-x-0"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#8A8B86]">
                <span>Наведите или нажмите на раздел</span>
                <a
                  href="#formulas"
                  className="font-semibold text-[#E2F63B] hover:underline"
                >
                  К формулам 8 класса ↓
                </a>
              </div>
            </div>
          </div>
        </KineticSectionCard>
      </div>
    </section>
  );
}
