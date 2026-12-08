"use client";

import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Printer,
  Search,
  Sparkles,
  Calculator,
  X,
} from "lucide-react";
import {
  FORMULA_CATEGORIES,
  FORMULAS_8_GRADE,
  PHYSICS_CONSTANTS_8,
  type FormulaCategoryId,
  type FormulaEntry,
} from "@/data/formulas8";
import { FormulaMath } from "@/components/FormulaMath";
import { Reveal } from "@/components/Reveal";

interface Formulas8SectionProps {
  externalQuery?: string;
  onClearExternalQuery?: () => void;
}

type CalcMode = "heat" | "ohm" | "power" | "lens";

function formatPlainFormula(entry: FormulaEntry): string {
  const expr = entry.expression
    .map((t) => {
      if (t.type === "frac") return `(${t.num})/(${t.den})`;
      if (t.type === "sub" || t.type === "sup") return `${t.base ?? ""}${t.script ?? ""}`;
      return t.value ?? "";
    })
    .join("");
  return `${entry.title}: ${expr}`;
}

export function Formulas8Section({
  externalQuery = "",
  onClearExternalQuery,
}: Formulas8SectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FormulaCategoryId>("all");
  const [localQuery, setLocalQuery] = useState("");
  const [onlyImportant, setOnlyImportant] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [calcMode, setCalcMode] = useState<CalcMode>("heat");

  // Mini calculator state
  const [heatC, setHeatC] = useState("4200");
  const [heatM, setHeatM] = useState("2");
  const [heatDt, setHeatDt] = useState("50");

  const [ohmU, setOhmU] = useState("12");
  const [ohmR, setOhmR] = useState("4");

  const [powerU, setPowerU] = useState("220");
  const [powerI, setPowerI] = useState("2.5");

  const [lensF, setLensF] = useState("0.25");

  const activeQuery = (localQuery || externalQuery).trim().toLowerCase();

  const filteredFormulas = useMemo(() => {
    return FORMULAS_8_GRADE.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (onlyImportant && !item.important) {
        return false;
      }
      if (!activeQuery) return true;

      const haystack = [
        item.title,
        item.categoryLabel,
        item.note,
        ...(item.variants ?? []),
        ...item.variables.map((v) => `${v.symbol} ${v.meaning} ${v.unit}`),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(activeQuery);
    });
  }, [selectedCategory, onlyImportant, activeQuery]);

  async function handleCopy(entry: FormulaEntry) {
    try {
      await navigator.clipboard.writeText(formatPlainFormula(entry));
      setCopiedId(entry.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard might be unavailable in restricted contexts
    }
  }

  // Calculator outputs
  const heatResult =
    (Number.parseFloat(heatC) || 0) *
    (Number.parseFloat(heatM) || 0) *
    (Number.parseFloat(heatDt) || 0);
  const ohmResult =
    Number.parseFloat(ohmR) > 0
      ? (Number.parseFloat(ohmU) || 0) / Number.parseFloat(ohmR)
      : 0;
  const powerResult =
    (Number.parseFloat(powerU) || 0) * (Number.parseFloat(powerI) || 0);
  const lensResult =
    Number.parseFloat(lensF) !== 0 && !Number.isNaN(Number.parseFloat(lensF))
      ? 1 / Number.parseFloat(lensF)
      : 0;

  return (
    <section
      id="formulas"
      className="relative z-10 mt-10 border-t border-black/15 bg-[#F4F3EF] py-16 shadow-[0_-24px_80px_-24px_rgba(0,0,0,0.22)] sm:py-24"
    >
      <div className="mx-auto max-w-[1260px] px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1 font-tech text-[11px] uppercase tracking-[0.16em] text-[#474845]">
              <span className="h-2 w-2 rounded-full bg-[#121413]" />
              ФИНАЛЬНЫЙ РАЗДЕЛ • ПОЛНЫЙ КУРС
            </div>
            <h2 className="mt-3 font-editorial text-4xl leading-[1.05] tracking-tight text-[#121413] sm:text-5xl lg:text-6xl">
              Все формулы по физике за{" "}
              <span className="italic font-normal">8 класс</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52534F] sm:text-base">
              Полный справочник за весь 8 класс: тепловые явления, термодинамика
              и КПД, электростатика, законы постоянного тока, электромагнетизм и
              оптика — с расшифровкой каждой буквы, единицами СИ и таблицей
              констант.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#121413] transition-colors hover:bg-[#121413] hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              Распечатать шпаргалку
            </button>
            <div className="rounded-full bg-[#121413] px-4 py-2.5 font-tech text-xs text-[#E2F63B]">
              {FORMULAS_8_GRADE.length} формул + {PHYSICS_CONSTANTS_8.length}{" "}
              констант
            </div>
          </div>
        </div>

        {/* Search + Filter Controls */}
        <div className="no-print mt-10 rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7B76]" />
              <input
                type="text"
                value={localQuery || externalQuery}
                onChange={(e) => {
                  setLocalQuery(e.target.value);
                  if (!e.target.value && onClearExternalQuery) {
                    onClearExternalQuery();
                  }
                }}
                placeholder="Поиск по названию, букве или теме (например: Ом, КПД, линза, λ, Джоуль)..."
                className="w-full rounded-xl border border-black/10 bg-[#F9F8F5] py-2.5 pl-10 pr-10 text-sm text-[#141514] placeholder:text-[#8A8B86] focus:border-black/35 focus:outline-none"
              />
              {(localQuery || externalQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setLocalQuery("");
                    onClearExternalQuery?.();
                  }}
                  aria-label="Очистить поиск"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6F6A] hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyImportant((prev) => !prev)}
              className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                onlyImportant
                  ? "border-[#121413] bg-[#121413] text-[#E2F63B]"
                  : "border-black/10 bg-[#F9F8F5] text-[#2A2B29] hover:border-black/25"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Только ключевые
            </button>
          </div>

          {/* Category Tabs */}
          <div className="mt-4 flex flex-wrap gap-2">
            {FORMULA_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count =
                cat.id === "all"
                  ? FORMULAS_8_GRADE.length
                  : FORMULAS_8_GRADE.filter((f) => f.category === cat.id)
                      .length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isSelected
                      ? "bg-[#E2F63B] text-[#111211] font-semibold shadow-sm"
                      : "border border-black/10 bg-[#F7F6F2] text-[#474845] hover:border-black/25 hover:text-[#121413]"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`font-tech text-[10px] ${
                      isSelected ? "text-[#111211]/70" : "text-[#8A8B86]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Formulas Grid */}
        {filteredFormulas.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-black/10 bg-white p-12 text-center">
            <p className="font-editorial text-2xl text-[#121413]">
              Формулы по запросу не найдены
            </p>
            <p className="mt-2 text-sm text-[#5D5E5A]">
              Попробуйте сбросить фильтр или ввести другое слово (например: «ток»,
              «теплота», «линза»).
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setLocalQuery("");
                setOnlyImportant(false);
                onClearExternalQuery?.();
              }}
              className="mt-5 rounded-full bg-[#121413] px-5 py-2 text-xs font-semibold text-white"
            >
              Показать все формулы 8 класса
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredFormulas.map((entry, idx) => (
              <Reveal key={entry.id} delayMs={(idx % 6) * 45}>
                <article className="print-break-inside-avoid flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-white p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-tech text-[10px] uppercase tracking-[0.14em] text-[#6E6F6A]">
                      {entry.number} • {entry.categoryLabel}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {entry.important && (
                        <span className="rounded-full bg-[#E2F63B] px-2 py-0.5 font-tech text-[9px] font-semibold uppercase tracking-wider text-[#111211]">
                          База
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleCopy(entry)}
                        title="Скопировать формулу"
                        className="no-print inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/10 text-[#5D5E5A] transition-colors hover:bg-[#121413] hover:text-white"
                      >
                        {copiedId === entry.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <h3 className="mt-2.5 text-[15px] font-semibold leading-snug text-[#121413]">
                    {entry.title}
                  </h3>

                  {/* Formula Box */}
                  <div className="mt-4 flex min-h-[76px] items-center justify-center rounded-xl border border-black/10 bg-[#F7F6F2] px-4 py-3 text-center">
                    <FormulaMath tokens={entry.expression} />
                  </div>

                  {entry.variants && entry.variants.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {entry.variants.map((variant) => (
                        <span
                          key={variant}
                          className="rounded-md bg-[#F4F3EF] px-2 py-1 font-tech text-[10px] text-[#4C4D49]"
                        >
                          {variant}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Variables */}
                  <dl className="mt-4 space-y-1.5 border-t border-black/10 pt-3.5 text-xs">
                    {entry.variables.map((v) => (
                      <div
                        key={`${entry.id}-${v.symbol}`}
                        className="flex items-baseline justify-between gap-3"
                      >
                        <dt className="shrink-0 font-tech font-semibold text-[#121413]">
                          {v.symbol}
                        </dt>
                        <dd className="flex-1 text-[#5D5E5A]">{v.meaning}</dd>
                        <dd className="shrink-0 font-tech text-[10px] text-[#6E6F6A]">
                          [{v.unit}]
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <p className="mt-4 border-t border-black/5 pt-3 text-[11px] leading-relaxed text-[#6E6F6A]">
                  {entry.note}
                </p>
              </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Interactive 8th Grade Mini-Calculator + Constants Table */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Interactive Quick Calculator */}
          <div className="no-print lg:col-span-5 rounded-2xl border border-black/10 bg-[#121413] p-6 sm:p-8 text-white">
            <div className="flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.16em] text-[#E2F63B]">
              <Calculator className="h-4 w-4" />
              ПРАКТИКУМ 8 КЛАССА
            </div>
            <h3 className="mt-2 font-editorial text-2xl sm:text-3xl">
              Быстрый калькулятор формул
            </h3>
            <p className="mt-1.5 text-xs text-[#9A9B96]">
              Подставьте числа из задачи, чтобы проверить ответ.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { id: "heat", label: "Q = c·m·Δt" },
                { id: "ohm", label: "I = U / R" },
                { id: "power", label: "P = U · I" },
                { id: "lens", label: "D = 1 / F" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCalcMode(tab.id as CalcMode)}
                  className={`rounded-full px-3 py-1.5 font-tech text-[11px] transition-colors ${
                    calcMode === tab.id
                      ? "bg-[#E2F63B] text-[#111211] font-semibold"
                      : "border border-white/15 bg-white/5 text-white/75 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {calcMode === "heat" && (
              <div className="mt-6 space-y-3">
                <div className="grid grid-cols-3 gap-2.5">
                  <label className="text-[11px] text-[#A3A49F]">
                    c (Дж/кг·°C)
                    <input
                      type="number"
                      value={heatC}
                      onChange={(e) => setHeatC(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#1B1D1C] px-2.5 py-2 text-xs text-white focus:border-[#E2F63B] focus:outline-none"
                    />
                  </label>
                  <label className="text-[11px] text-[#A3A49F]">
                    m (кг)
                    <input
                      type="number"
                      value={heatM}
                      onChange={(e) => setHeatM(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#1B1D1C] px-2.5 py-2 text-xs text-white focus:border-[#E2F63B] focus:outline-none"
                    />
                  </label>
                  <label className="text-[11px] text-[#A3A49F]">
                    Δt (°C)
                    <input
                      type="number"
                      value={heatDt}
                      onChange={(e) => setHeatDt(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#1B1D1C] px-2.5 py-2 text-xs text-white focus:border-[#E2F63B] focus:outline-none"
                    />
                  </label>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#1B1D1C] p-4">
                  <div className="text-[11px] text-[#9A9B96]">Результат Q:</div>
                  <div className="mt-1 font-editorial text-2xl text-[#E2F63B]">
                    {heatResult.toLocaleString("ru-RU")} Дж{" "}
                    <span className="font-sans text-xs text-white/70">
                      ({(heatResult / 1000).toLocaleString("ru-RU")} кДж)
                    </span>
                  </div>
                </div>
              </div>
            )}

            {calcMode === "ohm" && (
              <div className="mt-6 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <label className="text-[11px] text-[#A3A49F]">
                    Напряжение U (В)
                    <input
                      type="number"
                      value={ohmU}
                      onChange={(e) => setOhmU(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#1B1D1C] px-2.5 py-2 text-xs text-white focus:border-[#E2F63B] focus:outline-none"
                    />
                  </label>
                  <label className="text-[11px] text-[#A3A49F]">
                    Сопротивление R (Ом)
                    <input
                      type="number"
                      value={ohmR}
                      onChange={(e) => setOhmR(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#1B1D1C] px-2.5 py-2 text-xs text-white focus:border-[#E2F63B] focus:outline-none"
                    />
                  </label>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#1B1D1C] p-4">
                  <div className="text-[11px] text-[#9A9B96]">Сила тока I:</div>
                  <div className="mt-1 font-editorial text-2xl text-[#E2F63B]">
                    {ohmResult.toFixed(3).replace(/\.?0+$/, "")} А
                  </div>
                </div>
              </div>
            )}

            {calcMode === "power" && (
              <div className="mt-6 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <label className="text-[11px] text-[#A3A49F]">
                    Напряжение U (В)
                    <input
                      type="number"
                      value={powerU}
                      onChange={(e) => setPowerU(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#1B1D1C] px-2.5 py-2 text-xs text-white focus:border-[#E2F63B] focus:outline-none"
                    />
                  </label>
                  <label className="text-[11px] text-[#A3A49F]">
                    Сила тока I (А)
                    <input
                      type="number"
                      value={powerI}
                      onChange={(e) => setPowerI(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/15 bg-[#1B1D1C] px-2.5 py-2 text-xs text-white focus:border-[#E2F63B] focus:outline-none"
                    />
                  </label>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#1B1D1C] p-4">
                  <div className="text-[11px] text-[#9A9B96]">Мощность P:</div>
                  <div className="mt-1 font-editorial text-2xl text-[#E2F63B]">
                    {powerResult.toLocaleString("ru-RU")} Вт{" "}
                    <span className="font-sans text-xs text-white/70">
                      ({(powerResult / 1000).toLocaleString("ru-RU")} кВт)
                    </span>
                  </div>
                </div>
              </div>
            )}

            {calcMode === "lens" && (
              <div className="mt-6 space-y-3">
                <label className="block text-[11px] text-[#A3A49F]">
                  Фокусное расстояние F (в метрах, со знаком + или −)
                  <input
                    type="number"
                    step="0.05"
                    value={lensF}
                    onChange={(e) => setLensF(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#1B1D1C] px-2.5 py-2 text-xs text-white focus:border-[#E2F63B] focus:outline-none"
                  />
                </label>
                <div className="rounded-xl border border-white/10 bg-[#1B1D1C] p-4">
                  <div className="text-[11px] text-[#9A9B96]">
                    Оптическая сила D:
                  </div>
                  <div className="mt-1 font-editorial text-2xl text-[#E2F63B]">
                    {lensResult.toFixed(2).replace(/\.?0+$/, "")} дптр
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Constants Table */}
          <div className="print-break-inside-avoid lg:col-span-7 rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#6E6F6A]">
                  ТАБЛИЦА КОНСТАНТ
                </span>
                <h3 className="mt-1 font-editorial text-2xl sm:text-3xl text-[#121413]">
                  Табличные значения для задач 8 класса
                </h3>
              </div>
              <span className="text-xs text-[#6E6F6A]">СИ (Международная система)</span>
            </div>

            <div className="mt-5 divide-y divide-black/10">
              {PHYSICS_CONSTANTS_8.map((c) => (
                <div
                  key={c.symbol}
                  className="grid grid-cols-12 items-center gap-2 py-2.5 text-xs"
                >
                  <div className="col-span-3 sm:col-span-2 font-tech font-semibold text-[#121413]">
                    {c.symbol}
                  </div>
                  <div className="col-span-9 sm:col-span-5">
                    <div className="font-medium text-[#141514]">{c.name}</div>
                    <div className="text-[11px] text-[#7A7B76] hidden sm:block">
                      {c.context}
                    </div>
                  </div>
                  <div className="col-span-12 sm:col-span-5 sm:text-right font-tech text-[#121413]">
                    <span className="rounded-md bg-[#F4F3EF] px-2 py-0.5 font-semibold">
                      {c.value}
                    </span>{" "}
                    <span className="text-[11px] text-[#6E6F6A]">{c.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
