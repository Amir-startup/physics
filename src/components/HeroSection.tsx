"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { KineticSectionCard } from "@/components/KineticSectionCard";

interface HeroSectionProps {
  onQuickSearch?: (query: string) => void;
}

const AVATAR_SCIENTISTS = [
  { name: "Ньютон", src: "/images/newton.jpg" },
  { name: "Эйнштейн", src: "/images/einstein.jpg" },
  { name: "Кюри", src: "/images/curie.jpg" },
  { name: "Тесла", src: "/images/tesla.jpg" },
];

export function HeroSection({ onQuickSearch }: HeroSectionProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = query.trim();
    if (onQuickSearch) {
      onQuickSearch(cleaned);
    }
    const target = document.getElementById("formulas");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <section className="relative py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <KineticSectionCard direction="left" maxTilt={3.6}>
          <div className="relative overflow-hidden rounded-[28px] border border-black/15 bg-[#F4F3EF] px-6 py-10 shadow-[0_40px_100px_-24px_rgba(0,0,0,0.45)] sm:px-12 sm:py-16 lg:py-20">
            {/* Micro top bar inside hero card */}
            <div className="animate-fade-up mb-10 flex items-center justify-between text-[11px] font-medium text-[#5D5E5A]">
              <span className="font-tech uppercase tracking-[0.16em]">
                ЭНЦИКЛОПЕДИЯ
              </span>
              <span className="font-editorial text-lg italic text-[#141514]">
                Physica.
              </span>
              <span className="font-tech uppercase tracking-[0.16em]">
                2026
              </span>
            </div>

            {/* Floating animated thumbnails matching "Launching soon" hero frame */}
            <div className="hidden md:block">
              <div
                style={{ "--thumb-rot": "-6deg" } as CSSProperties}
                className="animate-float-slow absolute left-7 top-16 h-24 w-28 overflow-hidden rounded-xl border border-black/10 bg-white p-1 shadow-lg transition-transform duration-300 hover:scale-110 hover:rotate-0"
              >
                <Image
                  src="/images/prism.jpg"
                  alt="Преломление света"
                  width={160}
                  height={120}
                  className="h-full w-full rounded-lg object-cover"
                />
              </div>

              <div
                style={{ "--thumb-rot": "6deg" } as CSSProperties}
                className="animate-float-reverse absolute right-8 top-14 h-24 w-24 overflow-hidden rounded-xl border border-black/10 bg-white p-1 shadow-lg transition-transform duration-300 hover:scale-110 hover:rotate-0"
              >
                <Image
                  src="/images/pendulum.jpg"
                  alt="Маятник"
                  width={150}
                  height={150}
                  className="h-full w-full rounded-lg object-cover"
                />
              </div>

              <div
                style={{ "--thumb-rot": "4deg" } as CSSProperties}
                className="animate-float-reverse absolute bottom-8 left-12 h-24 w-28 overflow-hidden rounded-xl border border-black/10 bg-white p-1 shadow-lg transition-transform duration-300 hover:scale-110 hover:rotate-0"
              >
                <Image
                  src="/images/filament.jpg"
                  alt="Лампа накаливания и катушка"
                  width={160}
                  height={120}
                  className="h-full w-full rounded-lg object-cover"
                />
              </div>

              <div
                style={{ "--thumb-rot": "-4deg" } as CSSProperties}
                className="animate-float-slow absolute bottom-8 right-10 h-28 w-24 overflow-hidden rounded-xl border border-black/10 bg-white p-1 shadow-lg transition-transform duration-300 hover:scale-110 hover:rotate-0"
              >
                <Image
                  src="/images/newton.jpg"
                  alt="Исаак Ньютон"
                  width={140}
                  height={180}
                  className="h-full w-full rounded-lg object-cover"
                />
              </div>
            </div>

            {/* Central editorial content */}
            <div className="relative mx-auto max-w-2xl text-center">
              <div
                style={{ animationDelay: "60ms" }}
                className="animate-fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/85 px-3.5 py-1 text-[11px] font-medium text-[#474845]"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#141514]" />
                Зачем она нужна • Кто её создал • Все формулы 8 класса
              </div>

              <h1
                style={{ animationDelay: "120ms" }}
                className="animate-fade-up font-editorial text-4xl leading-[1.03] tracking-tight text-[#121413] sm:text-6xl lg:text-[68px]"
              >
                Физика — язык{" "}
                <span className="italic font-normal text-[#121413]">
                  Вселенной
                </span>
              </h1>

              <p
                style={{ animationDelay: "180ms" }}
                className="animate-fade-up mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#4C4D49] sm:text-base"
              >
                Это наука о том, как устроена природа — от движения планет и
                тепла солнечных лучей до электричества в вашем телефоне. Здесь
                собрано главное: смысл физики, великие учёные и полный
                справочник формул за весь 8 класс.
              </p>

              {/* Interactive search pill */}
              <form
                onSubmit={handleSubmit}
                style={{ animationDelay: "240ms" }}
                className="animate-fade-up mx-auto mt-7 flex max-w-md items-center rounded-full border border-black/15 bg-white p-1.5 shadow-sm transition-shadow focus-within:border-black/40 focus-within:shadow-md"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Найти формулу (напр. закон Ома, КПД, линза)..."
                  className="w-full bg-transparent px-4 text-xs sm:text-sm text-[#141514] placeholder:text-[#8A8B86] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#121413] px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.03] hover:bg-[#2A2B29] active:scale-95"
                >
                  Найти
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </button>
              </form>

              {/* Overlapping circular avatars + quick links */}
              <div
                style={{ animationDelay: "300ms" }}
                className="animate-fade-up mt-7 flex flex-col items-center justify-center gap-2.5"
              >
                <div className="flex items-center -space-x-2.5">
                  {AVATAR_SCIENTISTS.map((person) => (
                    <div
                      key={person.name}
                      className="h-9 w-9 overflow-hidden rounded-full border-2 border-[#F4F3EF] bg-[#141514] shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:z-10"
                      title={person.name}
                    >
                      <Image
                        src={person.src}
                        alt={person.name}
                        width={48}
                        height={48}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-[11px] font-medium text-[#5D5E5A]">
                  Галилей • Ньютон • Фарадей • Кюри • Тесла • Эйнштейн
                </p>
              </div>

              {/* Mobile thumbnails strip */}
              <div className="mt-8 grid grid-cols-3 gap-2.5 md:hidden">
                <div className="overflow-hidden rounded-xl border border-black/10 bg-white p-1">
                  <Image
                    src="/images/prism.jpg"
                    alt="Призма"
                    width={200}
                    height={150}
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-black/10 bg-white p-1">
                  <Image
                    src="/images/pendulum.jpg"
                    alt="Маятник"
                    width={200}
                    height={150}
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-black/10 bg-white p-1">
                  <Image
                    src="/images/filament.jpg"
                    alt="Лампа"
                    width={200}
                    height={150}
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </KineticSectionCard>
      </div>
    </section>
  );
}
