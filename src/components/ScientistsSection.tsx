"use client";

import { useState } from "react";
import Image from "next/image";
import { SCIENTISTS, TIMELINE_EVENTS } from "@/data/physics";
import { Sparkles, Check } from "lucide-react";
import { KineticSectionCard } from "@/components/KineticSectionCard";
import { Reveal } from "@/components/Reveal";

export function ScientistsSection() {
  const [selectedId, setSelectedId] = useState<string>(SCIENTISTS[0].id);
  const selected =
    SCIENTISTS.find((s) => s.id === selectedId) ?? SCIENTISTS[0];

  return (
    <section id="scientists" className="relative py-10 sm:py-16">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        <KineticSectionCard direction="left" maxTilt={3.8}>
          <div className="overflow-hidden rounded-[28px] border border-white/15 bg-[#121413] px-6 py-12 text-[#F5F4F0] shadow-[0_40px_110px_-22px_rgba(0,0,0,0.65)] sm:px-10 sm:py-16">
            {/* Centered Editorial Header matching "Built to outlast the moment" */}
            <Reveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#9A9B96]">
                  ЧАСТЬ 02 • ПЕРВООТКРЫВАТЕЛИ
                </p>
                <h2 className="mt-3 font-editorial text-4xl leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                  Создана, чтобы{" "}
                  <span className="italic font-normal text-[#E2F63B]">
                    объяснить
                  </span>{" "}
                  реальность
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#A3A49F] sm:text-base">
                  Физику не придумал один человек — её собирали веками путём
                  опытов, споров и смелых догадок. Нажмите на портрет учёного,
                  чтобы открыть его законы.
                </p>
              </div>
            </Reveal>

            {/* 4 Portrait Cards Grid */}
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SCIENTISTS.map((scientist, idx) => {
                const isActive = scientist.id === selected.id;
                return (
                  <Reveal key={scientist.id} delayMs={idx * 80}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(scientist.id)}
                      className={`group relative w-full overflow-hidden rounded-2xl text-left transition-all duration-300 hover:-translate-y-1.5 ${
                        isActive
                          ? "ring-2 ring-[#E2F63B] ring-offset-2 ring-offset-[#121413]"
                          : "border border-white/10 hover:border-white/30"
                      }`}
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1A1C1B]">
                        <Image
                          src={scientist.portrait}
                          alt={scientist.name}
                          width={600}
                          height={800}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                        <div className="absolute top-3.5 left-3.5">
                          <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-1 font-tech text-[10px] uppercase tracking-wider text-white/80 backdrop-blur-sm">
                            {scientist.years}
                          </span>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-5">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-[#E2F63B]">
                            {scientist.era}
                          </p>
                          <h3 className="mt-1 font-editorial text-2xl text-white">
                            {scientist.name}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/75">
                            «{scientist.quote}»
                          </p>
                        </div>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Interactive Dossier for Selected Scientist with animated transition */}
            <div
              key={selected.id}
              className="animate-panel-swap mt-8 rounded-2xl border border-white/15 bg-[#191B1A] p-6 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-1.5 font-tech text-[11px] uppercase tracking-[0.16em] text-[#E2F63B]">
                    <Sparkles className="h-3.5 w-3.5" />
                    ДОСЬЕ УЧЁНОГО • {selected.years}
                  </span>
                  <h3 className="mt-2 font-editorial text-3xl text-white">
                    {selected.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#A3A49F]">{selected.role}</p>

                  <div className="mt-5 rounded-xl border border-white/10 bg-[#111312] p-4">
                    <p className="font-tech text-[10px] uppercase tracking-widest text-[#8E908B]">
                      КЛЮЧЕВАЯ ФОРМУЛА / ИДЕЯ
                    </p>
                    <p className="mt-1.5 font-editorial text-xl text-[#E2F63B]">
                      {selected.keyLaw}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {selected.discoveries.map((discovery, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs sm:text-sm text-[#E5E4DF] transition-colors hover:bg-white/[0.07]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E2F63B]" />
                        <span>{discovery}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#A3A49F] border-t border-white/10 pt-4">
                    <strong className="text-white font-medium">
                      Влияние сегодня:
                    </strong>{" "}
                    {selected.impact}
                  </p>
                </div>
              </div>
            </div>

            {/* Historical Timeline Strip */}
            <div className="mt-12 border-t border-white/10 pt-10">
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#8E908B]">
                    ХРОНОЛОГИЯ ОТКРЫТИЙ
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl sm:text-3xl text-white">
                    От рычага Архимеда до квантового мира
                  </h3>
                </div>
                <p className="text-xs text-[#8E908B]">
                  Ключевые этапы становления физики за 2300 лет
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TIMELINE_EVENTS.map((ev, idx) => (
                  <Reveal key={ev.year} delayMs={idx * 60}>
                    <div className="h-full rounded-xl border border-white/10 bg-[#171918] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25">
                      <div className="flex items-center justify-between">
                        <span className="font-tech text-xs font-medium text-[#E2F63B]">
                          {ev.year}
                        </span>
                        <span className="text-[11px] text-[#9A9B96]">
                          {ev.scientist}
                        </span>
                      </div>
                      <h4 className="mt-2 font-editorial text-lg text-white">
                        {ev.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#A3A49F]">
                        {ev.summary}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </KineticSectionCard>
      </div>
    </section>
  );
}
