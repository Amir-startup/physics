import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { auth, isNeonAuthConfigured } from "@/lib/auth/server";
import { KineticBackdrop } from "@/components/KineticBackdrop";
import { SignOutButton } from "@/components/SignOutButton";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  if (!isNeonAuthConfigured) {
    return (
      <div className="relative flex min-h-screen items-center justify-center bg-white px-4">
        <KineticBackdrop />
        <div className="relative z-10 max-w-lg rounded-[26px] border border-black/15 bg-[#F4F3EF] p-8 shadow-xl">
          <p className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#5D5E5A]">
            NEON AUTH • НАСТРОЙКА
          </p>
          <h1 className="mt-3 font-editorial text-3xl text-[#121413]">
            Остался 1 шаг в <span className="italic font-normal">.env.local</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4C4D49]">
            Укажите <code className="rounded bg-white px-1.5 py-0.5 font-tech text-xs">NEON_AUTH_BASE_URL</code>{" "}
            из Neon Console (раздел Auth → Configuration) в файле{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-tech text-xs">.env.local</code>{" "}
            и перезапустите сервер, чтобы заработала регистрация и личный кабинет.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#121413] px-5 py-2.5 text-xs font-semibold text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              На главную
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const { data } = await auth.getSession();
  const user = data?.user;

  if (!user) {
    redirect("/auth/sign-in");
  }

  return (
    <div className="relative min-h-screen bg-white">
      <KineticBackdrop />

      <div className="relative z-10 mx-auto max-w-[1000px] px-4 py-8 sm:px-8">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/90 px-4 py-2 text-xs font-semibold text-[#141514] backdrop-blur-md transition-colors hover:bg-[#121413] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            На главную
          </Link>
          <SignOutButton />
        </div>

        <div className="overflow-hidden rounded-[28px] border border-black/15 bg-[#F4F3EF] p-6 shadow-[0_38px_95px_-24px_rgba(0,0,0,0.42)] sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E2F63B] px-3 py-1 font-tech text-[10px] font-semibold uppercase tracking-wider text-[#111211]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Сессия Neon Better Auth активна
              </span>
              <h1 className="mt-3 font-editorial text-3xl text-[#121413] sm:text-4xl">
                {user.name || "Ученик 8 класса"}
              </h1>
              <p className="mt-1 font-tech text-xs text-[#5D5E5A]">
                {user.email}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              href="/#formulas"
              className="group flex items-center justify-between rounded-2xl border border-black/10 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <p className="font-tech text-[10px] uppercase tracking-wider text-[#6E6F6A]">
                  СПРАВОЧНИК
                </p>
                <p className="mt-1 font-editorial text-xl text-[#121413]">
                  Все 36 формул 8 класса
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#121413] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/#scientists"
              className="group flex items-center justify-between rounded-2xl border border-black/10 bg-[#121413] p-5 text-white transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div>
                <p className="font-tech text-[10px] uppercase tracking-wider text-[#E2F63B]">
                  ИСТОРИЯ НАУКИ
                </p>
                <p className="mt-1 font-editorial text-xl">
                  Учёные и их законы
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#E2F63B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
