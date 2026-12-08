"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#why", label: "Зачем физика" },
  { href: "#scientists", label: "Учёные" },
  { href: "#breakthroughs", label: "Открытия" },
  { href: "#domains", label: "Разделы" },
  { href: "#formulas", label: "Формулы 8 кл." },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-3.5 sm:px-8">
        <a
          href="#"
          className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#5D5E5A] hover:text-[#141514] transition-colors"
        >
          НАУКА • VIII КЛАСС
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#2A2B29]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-black transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-black after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#formulas"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#E2F63B] px-4 py-2 text-[12px] font-semibold tracking-tight text-[#111211] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Все формулы 8 кл.
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#141514]"
            aria-label="Открыть меню"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-black/10 bg-[#F4F3EF] px-5 py-4">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#141514] py-1"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#formulas"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex justify-center rounded-full bg-[#E2F63B] px-4 py-2.5 text-xs font-semibold text-[#111211]"
            >
              Перейти к формулам 8 класса
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
