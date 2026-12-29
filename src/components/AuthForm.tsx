"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Loader2, Lock, Mail, User } from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { KineticBackdrop } from "@/components/KineticBackdrop";

interface AuthFormProps {
  mode: "sign-in" | "sign-up";
}

function translateAuthError(message?: string): string {
  if (!message) return "Не удалось выполнить запрос. Проверьте данные и попробуйте снова.";
  const lower = message.toLowerCase();
  if (lower.includes("invalid email or password") || lower.includes("invalid credentials")) {
    return "Неверный email или пароль.";
  }
  if (lower.includes("user already exists") || lower.includes("already registered")) {
    return "Пользователь с таким email уже зарегистрирован.";
  }
  if (lower.includes("password") && lower.includes("short")) {
    return "Пароль должен содержать минимум 8 символов.";
  }
  if (lower.includes("neon_auth_not_configured") || lower.includes("503")) {
    return "Не задан NEON_AUTH_BASE_URL в .env.local. Скопируйте URL из Neon Console → Auth → Configuration.";
  }
  return message;
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSignUp = mode === "sign-up";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (isSignUp && password.length < 8) {
      setError("Пароль должен быть не короче 8 символов.");
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const res = await authClient.signUp.email({
          name: name.trim(),
          email: email.trim(),
          password,
        });
        if (res.error) {
          setError(translateAuthError(res.error.message));
          return;
        }
      } else {
        const res = await authClient.signIn.email({
          email: email.trim(),
          password,
        });
        if (res.error) {
          setError(translateAuthError(res.error.message));
          return;
        }
      }

      router.push("/profile");
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : undefined;
      setError(translateAuthError(msg));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-white">
      <KineticBackdrop />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-between px-4 py-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/90 px-4 py-2 text-xs font-semibold text-[#141514] backdrop-blur-md transition-colors hover:bg-[#121413] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          На главную
        </Link>

        <span className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#141514] bg-white/90 px-3 py-1.5 rounded-full border border-black/10">
          NEON AUTH • BETTER AUTH
        </span>
      </div>

      <main className="relative z-10 mx-auto flex w-full max-w-[500px] flex-1 items-center px-4 py-8">
        <div className="animate-fade-up w-full overflow-hidden rounded-[28px] border border-black/15 bg-[#F4F3EF] p-6 shadow-[0_40px_100px_-24px_rgba(0,0,0,0.45)] sm:p-10">
          <div className="flex items-center justify-between text-[11px] text-[#5D5E5A]">
            <span className="font-editorial text-lg italic text-[#141514]">
              Physica.
            </span>
            <span className="font-tech uppercase tracking-[0.16em]">
              {isSignUp ? "РЕГИСТРАЦИЯ" : "ВХОД В КАБИНЕТ"}
            </span>
          </div>

          <h1 className="mt-5 font-editorial text-3xl leading-[1.08] tracking-tight text-[#121413] sm:text-4xl">
            {isSignUp ? (
              <>
                Создать <span className="italic font-normal">аккаунт</span>
              </>
            ) : (
              <>
                С возвращением в{" "}
                <span className="italic font-normal">Physica</span>
              </>
            )}
          </h1>

          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5D5E5A]">
            {isSignUp
              ? "Зарегистрируйтесь через Neon Better Auth, чтобы открыть личный профиль ученика 8 класса."
              : "Войдите в свой аккаунт, чтобы перейти к профилю и формулам 8 класса."}
          </p>

          {/* Mode switch */}
          <div className="mt-6 grid grid-cols-2 rounded-full border border-black/10 bg-white p-1">
            <Link
              href="/auth/sign-in"
              className={`rounded-full py-2 text-center text-xs font-semibold transition-colors ${
                !isSignUp
                  ? "bg-[#121413] text-white"
                  : "text-[#5D5E5A] hover:text-[#121413]"
              }`}
            >
              Вход
            </Link>
            <Link
              href="/auth/sign-up"
              className={`rounded-full py-2 text-center text-xs font-semibold transition-colors ${
                isSignUp
                  ? "bg-[#E2F63B] text-[#111211]"
                  : "text-[#5D5E5A] hover:text-[#121413]"
              }`}
            >
              Регистрация
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {isSignUp && (
              <div>
                <label
                  htmlFor="name"
                  className="block font-tech text-[10px] uppercase tracking-[0.14em] text-[#4C4D49]"
                >
                  Имя
                </label>
                <div className="relative mt-1.5">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7B76]" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например, Арман"
                    className="w-full rounded-xl border border-black/15 bg-white py-2.5 pl-10 pr-4 text-sm text-[#141514] placeholder:text-[#9A9B96] focus:border-black/40 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block font-tech text-[10px] uppercase tracking-[0.14em] text-[#4C4D49]"
              >
                Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7B76]" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full rounded-xl border border-black/15 bg-white py-2.5 pl-10 pr-4 text-sm text-[#141514] placeholder:text-[#9A9B96] focus:border-black/40 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-tech text-[10px] uppercase tracking-[0.14em] text-[#4C4D49]"
              >
                Пароль
              </label>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A7B76]" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Минимум 8 символов"
                  className="w-full rounded-xl border border-black/15 bg-white py-2.5 pl-10 pr-4 text-sm text-[#141514] placeholder:text-[#9A9B96] focus:border-black/40 focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/25 bg-red-50 px-4 py-3 text-xs leading-relaxed text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#121413] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2A2B29] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isSignUp ? "Создаём аккаунт..." : "Входим..."}
                </>
              ) : (
                <>
                  {isSignUp ? "Зарегистрироваться" : "Войти"}
                  <ArrowUpRight className="h-4 w-4 text-[#E2F63B]" />
                </>
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
