"use client";

const ROWS = [
  { text: "ФИЗИКА НАУКА • ЗАКОНЫ МИРА • ", dir: "left" },
  { text: "ГАЛИЛЕЙ • НЬЮТОН • ЭЙНШТЕЙН • ", dir: "right" },
  { text: "КЮРИ • ТЕСЛА • ФАРАДЕЙ • МАКСВЕЛЛ • ", dir: "left" },
  { text: "МЕХАНИКА • ТЕПЛОТА • ТОК • ОПТИКА • ", dir: "right" },
  { text: "ФОРМУЛЫ 8 КЛАССА • PHYSICA • ", dir: "left" },
];

export function KineticBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 flex flex-col justify-between overflow-hidden bg-white py-2 opacity-[0.94]"
    >
      {ROWS.map((row, idx) => (
        <div key={idx} className="w-full overflow-hidden whitespace-nowrap">
          <div
            className={`backdrop-typography inline-flex text-[15vw] sm:text-[12vw] lg:text-[10.5vw] uppercase ${
              row.dir === "left"
                ? "animate-marquee-left"
                : "animate-marquee-right"
            }`}
          >
            <span>{row.text.repeat(3)}</span>
            <span>{row.text.repeat(3)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
