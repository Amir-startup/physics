"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BREAKTHROUGH_SLIDES } from "@/data/physics";
import { KineticSectionCard } from "@/components/KineticSectionCard";

export function BreakthroughCarousel() {
  const [index, setIndex] = useState(0);
  const slide = BREAKTHROUGH_SLIDES[index];

  function prevSlide() {
    setIndex(
      (prev) => (prev - 1 + BREAKTHROUGH_SLIDES.length) % BREAKTHROUGH_SLIDES.length
    );
  }

  function nextSlide() {
    setIndex((prev) => (prev + 1) % BREAKTHROUGH_SLIDES.length);
  }

  return (
    <section id="breakthroughs" className="relative py-10 sm:py-16">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <KineticSectionCard direction="right" maxTilt={3.6}>
          <div className="overflow-hidden rounded-[28px] border border-black/15 bg-[#F7F6F2] p-6 shadow-[0_38px_95px_-24px_rgba(0,0,0,0.42)] sm:p-10 lg:p-12">
            <div className="mb-8 text-center">
              <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#6E6F6A]">
                ЧАСТЬ 03 • КАК РОЖДАЛИСЬ ЗАКОНЫ
              </p>
              <h2 className="mt-2 font-editorial text-3xl leading-[1.08] tracking-tight text-[#121413] sm:text-5xl">
                Что происходит после{" "}
                <span className="italic font-normal">открытия</span> закона
              </h2>
            </div>

            <div
              key={slide.id}
              className="animate-panel-swap grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    width={700}
                    height={700}
                    className="aspect-[4/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#6E6F6A]">
                      {slide.era}
                    </span>
                    <span className="font-tech text-[11px] text-[#6E6F6A]">
                      0{index + 1} / 0{BREAKTHROUGH_SLIDES.length}
                    </span>
                  </div>

                  <h3 className="mt-3 font-editorial text-2xl sm:text-3xl text-[#121413]">
                    {slide.title}
                  </h3>

                  <blockquote className="mt-4 text-base sm:text-xl leading-relaxed text-[#2A2B29]">
                    {slide.quote}
                  </blockquote>

                  <p className="mt-3 text-xs font-medium text-[#5D5E5A]">
                    — {slide.author}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-black/10 pt-5">
                  {slide.stats.map((stat) => (
                    <div key={stat.label}>
                      <div className="font-editorial text-2xl sm:text-3xl text-[#121413]">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-[11px] leading-snug text-[#5D5E5A]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-black/10 pt-5">
                  <a
                    href="#formulas"
                    className="inline-flex items-center rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#121413] transition-all hover:-translate-y-0.5 hover:bg-[#121413] hover:text-white"
                  >
                    Смотреть формулы раздела
                  </a>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Предыдущий прорыв"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#121413] transition-transform hover:scale-105 hover:bg-[#121413] hover:text-white active:scale-95"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Следующий прорыв"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#121413] transition-transform hover:scale-105 hover:bg-[#121413] hover:text-white active:scale-95"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </KineticSectionCard>
      </div>
    </section>
  );
}
