"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, User, X } from "lucide-react";
import { authClient } from "@/lib/auth/client";

const NAV_LINKS = [
  { href: "#why", label: "Зачем физика" },
  { href: "#scientists", label: "Учёные" },
  { href: "#breakthroughs", label: "Открытия" },
  { href: "#domains", label: "Разделы" },
  { href: "#formulas", label: "Формулы 8 кл." },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-3.5 sm:px-8">
        <Link
          href="/"
          className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#5D5E5A] hover:text-[#141514] transition-colors"
        >
          НАУКА • VIII КЛАСС
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-[#2A2B29]">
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

        <div className="flex items-center gap-2.5">
          {user ? (
            <Link
              href="/profile"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#F4F3EF] px-3.5 py-1.5 text-[12px] font-semibold text-[#111211] transition-colors hover:bg-[#121413] hover:text-white"
            >
              <User className="h-3.5 w-3.5" />
              <span>{user.name || user.email}</span>
            </Link>
          ) : (
            <>
              <Link
                href="/auth/sign-in"
                className="hidden sm:inline-flex items-center rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#141514] transition-colors hover:bg-[#F4F3EF]"
              >
                Войти
              </Link>
              <Link
                href="/auth/sign-up"
                className="hidden sm:inline-flex items-center rounded-full bg-[#E2F63B] px-4 py-1.5 text-[12px] font-semibold tracking-tight text-[#111211] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Регистрация
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#141514]"
            aria-label="Открыть меню"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-black/10 bg-[#F4F3EF] px-5 py-4">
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
            <div className="mt-2 flex flex-col gap-2 border-t border-black/10 pt-3">
              {user ? (
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex justify-center rounded-full bg-[#121413] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  Профиль: {user.name || user.email}
                </Link>
              ) : (
                <>
                  <Link
                    href="/auth/sign-in"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex justify-center rounded-full border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold text-[#141514]"
                  >
                    Войти
                  </Link>
                  <Link
                    href="/auth/sign-up"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex justify-center rounded-full bg-[#E2F63B] px-4 py-2.5 text-xs font-semibold text-[#111211]"
                  >
                    Регистрация
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
