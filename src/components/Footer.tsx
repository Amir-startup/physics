export function Footer() {
  return (
    <footer className="relative z-10 border-t border-black/10 bg-white pt-14 pb-8 text-[#141514]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="grid gap-10 rounded-[24px] border border-black/10 bg-[#F4F3EF] p-6 sm:p-10 md:grid-cols-12">
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="font-editorial text-2xl italic text-[#121413]">
                Physica.
              </span>
              <h3 className="mt-3 font-editorial text-2xl sm:text-3xl leading-snug text-[#121413]">
                Начни понимать мир через законы природы
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5D5E5A]">
                Написано на Next.js • Интерактивный гид по физике и полный
                сборник формул за 8 класс.
              </p>
            </div>

            <div>
              <a
                href="#formulas"
                className="inline-flex items-center rounded-full bg-[#E2F63B] px-5 py-2.5 text-xs font-semibold text-[#111211] transition-transform hover:-translate-y-0.5"
              >
                Открыть шпаргалку 8 класса ↑
              </a>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-6 sm:grid-cols-3 text-xs">
            <div>
              <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#6E6F6A]">
                НАВИГАЦИЯ
              </p>
              <ul className="mt-3 space-y-2.5 font-medium text-[#2A2B29]">
                <li>
                  <a href="#why" className="hover:text-black">
                    Зачем нужна физика
                  </a>
                </li>
                <li>
                  <a href="#scientists" className="hover:text-black">
                    Великие учёные
                  </a>
                </li>
                <li>
                  <a href="#breakthroughs" className="hover:text-black">
                    История открытий
                  </a>
                </li>
                <li>
                  <a href="#domains" className="hover:text-black">
                    Разделы науки
                  </a>
                </li>
                <li>
                  <a href="#formulas" className="hover:text-black">
                    Формулы 8 класса
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#6E6F6A]">
                ПЕРВООТКРЫВАТЕЛИ
              </p>
              <ul className="mt-3 space-y-2.5 text-[#5D5E5A]">
                <li>Галилео Галилей</li>
                <li>Исаак Ньютон</li>
                <li>Майкл Фарадей</li>
                <li>Мария Кюри</li>
                <li>Никола Тесла</li>
                <li>Альберт Эйнштейн</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#6E6F6A]">
                Темы 8 класса
              </p>
              <ul className="mt-3 space-y-2.5 text-[#5D5E5A]">
                <li>Тепловые явления</li>
                <li>Термодинамика и КПД</li>
                <li>Электростатика</li>
                <li>Законы постоянного тока</li>
                <li>Электромагнетизм</li>
                <li>Геометрическая оптика</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-[11px] text-[#7A7B76] sm:flex-row">
          <span>PHYSICA • NEXT.JS EDITORIAL GUIDE</span>
          <span>ВСЕ ФОРМУЛЫ 8 КЛАССА В ОДНОМ МЕСТЕ</span>
        </div>
      </div>
    </footer>
  );
}
