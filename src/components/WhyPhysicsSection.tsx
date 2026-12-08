import Image from "next/image";
import { Compass, Cpu, Sparkles } from "lucide-react";
import { WHY_PHYSICS_ITEMS } from "@/data/physics";
import { KineticSectionCard } from "@/components/KineticSectionCard";
import { Reveal } from "@/components/Reveal";

const ICONS = [Compass, Cpu, Sparkles];

export function WhyPhysicsSection() {
  return (
    <section id="why" className="relative py-10 sm:py-16">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
        <KineticSectionCard direction="right" maxTilt={3.8}>
          <div className="overflow-hidden rounded-[28px] border border-black/15 bg-[#F4F3EF] shadow-[0_38px_95px_-24px_rgba(0,0,0,0.42)]">
            <div className="border-b border-black/10 px-6 py-8 sm:px-10 sm:py-12">
              <Reveal>
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="font-tech text-[11px] uppercase tracking-[0.18em] text-[#6E6F6A]">
                      ЧАСТЬ 01 • СМЫСЛ НАУКИ
                    </p>
                    <h2 className="mt-2 font-editorial text-3xl leading-[1.08] tracking-tight text-[#121413] sm:text-5xl">
                      Зачем нужна{" "}
                      <span className="italic font-normal">физика</span> и для
                      чего она вообще
                    </h2>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-[#5D5E5A]">
                    От древнего греческого слова <em>physis</em> («природа») —
                    наука, которая ищет фундаментальные правила игры во
                    Вселенной и превращает их в технологии.
                  </p>
                </div>
              </Reveal>
            </div>

            {WHY_PHYSICS_ITEMS.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <Reveal key={item.id} delayMs={idx * 90}>
                  <article
                    className={`grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 ${
                      idx !== WHY_PHYSICS_ITEMS.length - 1
                        ? "border-b border-black/10"
                        : ""
                    }`}
                  >
                    <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white text-[#121413] transition-transform duration-300 hover:rotate-12">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-tech text-[11px] uppercase tracking-[0.16em] text-[#5D5E5A]">
                          {item.tag}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-editorial text-2xl sm:text-3xl tracking-tight text-[#121413]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#474845]">
                          {item.subtitle}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-[#5D5E5A]">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-baseline gap-3 border-t border-black/10 pt-4">
                        <span className="font-editorial text-3xl text-[#121413]">
                          {item.metric}
                        </span>
                        <span className="text-xs text-[#5D5E5A]">
                          {item.metricLabel}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          width={800}
                          height={600}
                          className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </KineticSectionCard>
      </div>
    </section>
  );
}
