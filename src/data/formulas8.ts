export type FormulaCategoryId =
  | "all"
  | "thermal"
  | "thermodynamics"
  | "electrostatics"
  | "current"
  | "magnetism"
  | "optics";

export interface MathToken {
  type: "text" | "frac" | "sup" | "sub";
  value?: string;
  num?: string;
  den?: string;
  base?: string;
  script?: string;
}

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaEntry {
  id: string;
  number: string;
  category: Exclude<FormulaCategoryId, "all">;
  categoryLabel: string;
  title: string;
  /** Structured tokens for crisp visual math rendering */
  expression: MathToken[];
  /** Alternative / derived forms shown concisely */
  variants?: string[];
  variables: FormulaVariable[];
  note: string;
  important?: boolean;
}

export interface PhysicsConstant {
  symbol: string;
  name: string;
  value: string;
  unit: string;
  context: string;
}

export const FORMULA_CATEGORIES: { id: FormulaCategoryId; label: string; countLabel?: string }[] = [
  { id: "all", label: "Все формулы 8 кл." },
  { id: "thermal", label: "Тепловые явления" },
  { id: "thermodynamics", label: "Термодинамика и КПД" },
  { id: "electrostatics", label: "Электростатика" },
  { id: "current", label: "Электрический ток" },
  { id: "magnetism", label: "Электромагнетизм" },
  { id: "optics", label: "Световые явления" },
];

export const FORMULAS_8_GRADE: FormulaEntry[] = [
  // 1. ТЕПЛОВЫЕ ЯВЛЕНИЯ
  {
    id: "heat-capacity",
    number: "01",
    category: "thermal",
    categoryLabel: "Тепловые явления",
    title: "Количество теплоты при нагревании и охлаждении",
    expression: [
      { type: "text", value: "Q = c · m · (t" },
      { type: "sub", base: "", script: "2" },
      { type: "text", value: " − t" },
      { type: "sub", base: "", script: "1" },
      { type: "text", value: ") = c · m · Δt" },
    ],
    variants: ["c = Q / (m · Δt)", "m = Q / (c · Δt)", "Δt = Q / (c · m)"],
    variables: [
      { symbol: "Q", meaning: "Количество теплоты", unit: "Дж" },
      { symbol: "c", meaning: "Удельная теплоёмкость вещества", unit: "Дж/(кг·°C)" },
      { symbol: "m", meaning: "Масса тела", unit: "кг" },
      { symbol: "t₁, t₂", meaning: "Начальная и конечная температуры", unit: "°C" },
    ],
    note: "Если тело нагревается, Q > 0; если остывает, тело отдаёт тепло (Q < 0).",
    important: true,
  },
  {
    id: "fuel-combustion",
    number: "02",
    category: "thermal",
    categoryLabel: "Тепловые явления",
    title: "Количество теплоты при сгорании топлива",
    expression: [{ type: "text", value: "Q = q · m" }],
    variants: ["q = Q / m", "m = Q / q"],
    variables: [
      { symbol: "Q", meaning: "Выделившаяся теплота", unit: "Дж" },
      { symbol: "q", meaning: "Удельная теплота сгорания топлива", unit: "Дж/кг" },
      { symbol: "m", meaning: "Масса сгоревшего топлива", unit: "кг" },
    ],
    note: "Значение q берётся из справочной таблицы (для бензина ≈ 4,6·10⁷ Дж/кг).",
  },
  {
    id: "melting",
    number: "03",
    category: "thermal",
    categoryLabel: "Тепловые явления",
    title: "Количество теплоты при плавлении и кристаллизации",
    expression: [{ type: "text", value: "Q = λ · m" }],
    variants: ["λ = Q / m", "m = Q / λ"],
    variables: [
      { symbol: "Q", meaning: "Теплота плавления / кристаллизации", unit: "Дж" },
      { symbol: "λ", meaning: "Удельная теплота плавления", unit: "Дж/кг" },
      { symbol: "m", meaning: "Масса кристаллического тела", unit: "кг" },
    ],
    note: "Процесс идёт при постоянной температуре плавления (для льда 0 °C).",
    important: true,
  },
  {
    id: "vaporization",
    number: "04",
    category: "thermal",
    categoryLabel: "Тепловые явления",
    title: "Количество теплоты при парообразовании и конденсации",
    expression: [{ type: "text", value: "Q = L · m" }],
    variants: ["L = Q / m", "m = Q / L", "В ряде учебников: Q = r · m"],
    variables: [
      { symbol: "Q", meaning: "Теплота парообразования / конденсации", unit: "Дж" },
      { symbol: "L (или r)", meaning: "Удельная теплота парообразования", unit: "Дж/кг" },
      { symbol: "m", meaning: "Масса пара / жидкости", unit: "кг" },
    ],
    note: "При конденсации пара выделяется ровно столько же теплоты, сколько затрачено на кипение.",
  },
  {
    id: "thermal-balance",
    number: "05",
    category: "thermal",
    categoryLabel: "Тепловые явления",
    title: "Уравнение теплового баланса",
    expression: [
      { type: "text", value: "Q" },
      { type: "sub", base: "", script: "отд" },
      { type: "text", value: " = Q" },
      { type: "sub", base: "", script: "получ" },
      { type: "text", value: "   (или Q" },
      { type: "sub", base: "", script: "1" },
      { type: "text", value: " + Q" },
      { type: "sub", base: "", script: "2" },
      { type: "text", value: " + ... = 0)" },
    ],
    variables: [
      { symbol: "Q_отд", meaning: "Модуль теплоты, отданной горячими телами", unit: "Дж" },
      { symbol: "Q_получ", meaning: "Теплота, полученная холодными телами", unit: "Дж" },
    ],
    note: "Справедливо для теплоизолированной системы без потерь в окружающую среду.",
    important: true,
  },
  {
    id: "humidity",
    number: "06",
    category: "thermal",
    categoryLabel: "Тепловые явления",
    title: "Относительная влажность воздуха",
    expression: [
      { type: "text", value: "φ = " },
      { type: "frac", num: "ρ", den: "ρ₀" },
      { type: "text", value: " · 100%  =  " },
      { type: "frac", num: "p", den: "p₀" },
      { type: "text", value: " · 100%" },
    ],
    variables: [
      { symbol: "φ", meaning: "Относительная влажность воздуха", unit: "%" },
      { symbol: "ρ", meaning: "Абсолютная влажность (плотность пара)", unit: "г/м³" },
      { symbol: "ρ₀", meaning: "Плотность насыщенного пара при той же t", unit: "г/м³" },
      { symbol: "p, p₀", meaning: "Парциальное давление и давление насыщенного пара", unit: "Па" },
    ],
    note: "Комфортная влажность для человека — от 40% до 60%. Измеряется психрометром.",
  },
  {
    id: "kelvin",
    number: "07",
    category: "thermal",
    categoryLabel: "Тепловые явления",
    title: "Связь шкалы Цельсия и абсолютной шкалы Кельвина",
    expression: [{ type: "text", value: "T = t + 273" }],
    variants: ["t = T − 273", "ΔT = Δt"],
    variables: [
      { symbol: "T", meaning: "Абсолютная температура", unit: "К" },
      { symbol: "t", meaning: "Температура по шкале Цельсия", unit: "°C" },
    ],
    note: "Точное значение сдвига 273,15 К; изменение температуры в °C и К всегда одинаково.",
  },
  {
    id: "mass-density",
    number: "08",
    category: "thermal",
    categoryLabel: "Тепловые явления",
    title: "Связь массы, плотности и объёма (для тепловых задач)",
    expression: [
      { type: "text", value: "m = ρ · V   ⇔   ρ = " },
      { type: "frac", num: "m", den: "V" },
    ],
    variables: [
      { symbol: "m", meaning: "Масса вещества (воды, топлива)", unit: "кг" },
      { symbol: "ρ", meaning: "Плотность вещества", unit: "кг/м³" },
      { symbol: "V", meaning: "Объём (1 л = 0,001 м³)", unit: "м³" },
    ],
    note: "Часто нужна, когда в условии дан объём воды или бензина в литрах, а не масса.",
  },

  // 2. ТЕРМОДИНАМИКА И КПД
  {
    id: "first-law-thermo",
    number: "09",
    category: "thermodynamics",
    categoryLabel: "Термодинамика и КПД",
    title: "Первый закон (начало) термодинамики",
    expression: [{ type: "text", value: "Q = ΔU + A" }],
    variants: ["ΔU = Q − A", "A = Q − ΔU"],
    variables: [
      { symbol: "Q", meaning: "Теплота, переданная системе", unit: "Дж" },
      { symbol: "ΔU", meaning: "Изменение внутренней энергии", unit: "Дж" },
      { symbol: "A", meaning: "Работа, совершённая системой (газом)", unit: "Дж" },
    ],
    note: "Закон сохранения энергии в тепловых процессах: тепло идёт на нагрев и на работу.",
    important: true,
  },
  {
    id: "gas-work",
    number: "10",
    category: "thermodynamics",
    categoryLabel: "Термодинамика и КПД",
    title: "Работа газа при постоянном давлении (изобарно)",
    expression: [
      { type: "text", value: "A = p · ΔV = p · (V" },
      { type: "sub", base: "", script: "2" },
      { type: "text", value: " − V" },
      { type: "sub", base: "", script: "1" },
      { type: "text", value: ")" },
    ],
    variables: [
      { symbol: "A", meaning: "Механическая работа газа", unit: "Дж" },
      { symbol: "p", meaning: "Давление газа", unit: "Па" },
      { symbol: "ΔV", meaning: "Изменение объёма газа", unit: "м³" },
    ],
    note: "При расширении газа работа положительна (A > 0), при сжатии — отрицательна.",
  },
  {
    id: "heat-engine-efficiency",
    number: "11",
    category: "thermodynamics",
    categoryLabel: "Термодинамика и КПД",
    title: "КПД теплового двигателя",
    expression: [
      { type: "text", value: "η = " },
      { type: "frac", num: "A_пол", den: "Q₁" },
      { type: "text", value: " · 100%  =  " },
      { type: "frac", num: "Q₁ − Q₂", den: "Q₁" },
      { type: "text", value: " · 100%" },
    ],
    variables: [
      { symbol: "η", meaning: "Коэффициент полезного действия", unit: "% (или доли)" },
      { symbol: "A_пол", meaning: "Полезная механическая работа", unit: "Дж" },
      { symbol: "Q₁", meaning: "Теплота от нагревателя (сгорания)", unit: "Дж" },
      { symbol: "Q₂", meaning: "Теплота, отданная холодильнику", unit: "Дж" },
    ],
    note: "Реальный КПД всегда меньше 100%, так как часть тепла уходит с выхлопами.",
    important: true,
  },
  {
    id: "carnot-efficiency",
    number: "12",
    category: "thermodynamics",
    categoryLabel: "Термодинамика и КПД",
    title: "Максимальный КПД идеального двигателя (цикл Карно)",
    expression: [
      { type: "text", value: "η" },
      { type: "sub", base: "", script: "max" },
      { type: "text", value: " = " },
      { type: "frac", num: "T₁ − T₂", den: "T₁" },
      { type: "text", value: " · 100%  =  (1 − " },
      { type: "frac", num: "T₂", den: "T₁" },
      { type: "text", value: ") · 100%" },
    ],
    variables: [
      { symbol: "T₁", meaning: "Абсолютная температура нагревателя", unit: "К" },
      { symbol: "T₂", meaning: "Абсолютная температура холодильника", unit: "К" },
    ],
    note: "Важно: температуры T₁ и T₂ подставляются строго в Кельвинах (T = t + 273)!",
  },

  // 3. ЭЛЕКТРОСТАТИКА
  {
    id: "charge-quantization",
    number: "13",
    category: "electrostatics",
    categoryLabel: "Электростатика",
    title: "Дискретность (квантование) электрического заряда",
    expression: [{ type: "text", value: "q = N · e" }],
    variants: ["N = |q| / e", "e = 1,6 · 10⁻¹⁹ Кл"],
    variables: [
      { symbol: "q", meaning: "Электрический заряд тела", unit: "Кл" },
      { symbol: "N", meaning: "Число избыточных или недостающих электронов", unit: "шт." },
      { symbol: "e", meaning: "Элементарный заряд", unit: "Кл" },
    ],
    note: "Заряд любого тела всегда кратен элементарному заряду одного электрона.",
  },
  {
    id: "charge-conservation",
    number: "14",
    category: "electrostatics",
    categoryLabel: "Электростатика",
    title: "Закон сохранения электрического заряда",
    expression: [
      { type: "text", value: "q" },
      { type: "sub", base: "", script: "1" },
      { type: "text", value: " + q" },
      { type: "sub", base: "", script: "2" },
      { type: "text", value: " + ... + q" },
      { type: "sub", base: "", script: "n" },
      { type: "text", value: " = const" },
    ],
    variants: ["После соприкосновения двух одинаковых шаров: q' = (q₁ + q₂) / 2"],
    variables: [
      { symbol: "q₁, q₂", meaning: "Алгебраические заряды тел (с учётом знака +/−)", unit: "Кл" },
    ],
    note: "В замкнутой системе суммарный заряд не исчезает и не возникает из ничего.",
  },
  {
    id: "coulomb-law",
    number: "15",
    category: "electrostatics",
    categoryLabel: "Электростатика",
    title: "Закон Кулона (сила взаимодействия точечных зарядов)",
    expression: [
      { type: "text", value: "F = k · " },
      { type: "frac", num: "|q₁| · |q₂|", den: "ε · r²" },
    ],
    variants: ["В вакууме и воздухе: ε = 1", "k = 9 · 10⁹ Н·м²/Кл²"],
    variables: [
      { symbol: "F", meaning: "Сила электростатического взаимодействия", unit: "Н" },
      { symbol: "q₁, q₂", meaning: "Модули зарядов", unit: "Кл" },
      { symbol: "r", meaning: "Расстояние между зарядами", unit: "м" },
      { symbol: "ε", meaning: "Диэлектрическая проницаемость среды", unit: "—" },
    ],
    note: "Одноимённые заряды отталкиваются, разноимённые притягиваются.",
    important: true,
  },
  {
    id: "electric-field-strength",
    number: "16",
    category: "electrostatics",
    categoryLabel: "Электростатика",
    title: "Напряжённость электрического поля",
    expression: [
      { type: "text", value: "E = " },
      { type: "frac", num: "F", den: "q" },
      { type: "text", value: "   и   E = k · " },
      { type: "frac", num: "|Q|", den: "ε · r²" },
    ],
    variants: ["F = q · E"],
    variables: [
      { symbol: "E", meaning: "Напряжённость электрического поля", unit: "Н/Кл (или В/м)" },
      { symbol: "F", meaning: "Сила, действующая на пробный заряд", unit: "Н" },
      { symbol: "q", meaning: "Пробный заряд", unit: "Кл" },
    ],
    note: "Силовая векторная характеристика поля; направлена от «+» к «−».",
  },
  {
    id: "capacitance",
    number: "17",
    category: "electrostatics",
    categoryLabel: "Электростатика",
    title: "Электроёмкость конденсатора",
    expression: [
      { type: "text", value: "C = " },
      { type: "frac", num: "q", den: "U" },
      { type: "text", value: "   и   C = " },
      { type: "frac", num: "ε₀ · ε · S", den: "d" },
    ],
    variants: ["q = C · U", "ε₀ = 8,85 · 10⁻¹² Ф/м"],
    variables: [
      { symbol: "C", meaning: "Электроёмкость", unit: "Ф (Фарад)" },
      { symbol: "q", meaning: "Заряд одной обкладки", unit: "Кл" },
      { symbol: "U", meaning: "Напряжение между обкладками", unit: "В" },
      { symbol: "S, d", meaning: "Площадь пластин и расстояние между ними", unit: "м², м" },
    ],
    note: "Ёмкость конденсатора зависит только от его геометрии и диэлектрика, но не от заряда.",
  },
  {
    id: "capacitor-energy",
    number: "18",
    category: "electrostatics",
    categoryLabel: "Электростатика",
    title: "Энергия заряженного конденсатора",
    expression: [
      { type: "text", value: "W = " },
      { type: "frac", num: "C · U²", den: "2" },
      { type: "text", value: " = " },
      { type: "frac", num: "q · U", den: "2" },
      { type: "text", value: " = " },
      { type: "frac", num: "q²", den: "2 · C" },
    ],
    variables: [
      { symbol: "W", meaning: "Энергия электрического поля конденсатора", unit: "Дж" },
      { symbol: "C", meaning: "Электроёмкость", unit: "Ф" },
      { symbol: "U", meaning: "Напряжение", unit: "В" },
      { symbol: "q", meaning: "Заряд", unit: "Кл" },
    ],
    note: "Используется во вспышках фотоаппаратов, дефибрилляторах и источниках питания.",
  },

  // 4. ЭЛЕКТРИЧЕСКИЙ ТОК
  {
    id: "electric-current",
    number: "19",
    category: "current",
    categoryLabel: "Электрический ток",
    title: "Сила электрического тока",
    expression: [
      { type: "text", value: "I = " },
      { type: "frac", num: "q", den: "t" },
    ],
    variants: ["q = I · t", "t = q / I"],
    variables: [
      { symbol: "I", meaning: "Сила тока", unit: "А (Ампер)" },
      { symbol: "q", meaning: "Заряд, прошедший через сечение проводника", unit: "Кл" },
      { symbol: "t", meaning: "Время прохождения тока", unit: "с" },
    ],
    note: "Измеряется амперметром, который подключают в цепь строго последовательно.",
    important: true,
  },
  {
    id: "voltage",
    number: "20",
    category: "current",
    categoryLabel: "Электрический ток",
    title: "Электрическое напряжение",
    expression: [
      { type: "text", value: "U = " },
      { type: "frac", num: "A", den: "q" },
    ],
    variants: ["A = U · q", "q = A / U"],
    variables: [
      { symbol: "U", meaning: "Напряжение на участке цепи", unit: "В (Вольт)" },
      { symbol: "A", meaning: "Работа электрического поля по переносу заряда", unit: "Дж" },
      { symbol: "q", meaning: "Перенесённый электрический заряд", unit: "Кл" },
    ],
    note: "Измеряется вольтметром, который подключают параллельно исследуемому участку.",
    important: true,
  },
  {
    id: "resistance",
    number: "21",
    category: "current",
    categoryLabel: "Электрический ток",
    title: "Электрическое сопротивление проводника",
    expression: [
      { type: "text", value: "R = ρ · " },
      { type: "frac", num: "l", den: "S" },
    ],
    variants: ["l = (R · S) / ρ", "S = (ρ · l) / R"],
    variables: [
      { symbol: "R", meaning: "Электрическое сопротивление", unit: "Ом" },
      { symbol: "ρ", meaning: "Удельное сопротивление материала", unit: "Ом·мм²/м" },
      { symbol: "l", meaning: "Длина проводника", unit: "м" },
      { symbol: "S", meaning: "Площадь поперечного сечения", unit: "мм²" },
    ],
    note: "Обратите внимание: площадь S в этой формуле часто подставляют сразу в мм², не переводя в м²!",
    important: true,
  },
  {
    id: "ohms-law",
    number: "22",
    category: "current",
    categoryLabel: "Электрический ток",
    title: "Закон Ома для участка цепи",
    expression: [
      { type: "text", value: "I = " },
      { type: "frac", num: "U", den: "R" },
    ],
    variants: ["U = I · R", "R = U / I"],
    variables: [
      { symbol: "I", meaning: "Сила тока", unit: "А" },
      { symbol: "U", meaning: "Напряжение на участке", unit: "В" },
      { symbol: "R", meaning: "Сопротивление участка", unit: "Ом" },
    ],
    note: "Главная формула электротехники: сила тока прямо пропорциональна напряжению и обратно пропорциональна сопротивлению.",
    important: true,
  },
  {
    id: "series-connection",
    number: "23",
    category: "current",
    categoryLabel: "Электрический ток",
    title: "Последовательное соединение проводников",
    expression: [
      { type: "text", value: "I = I₁ = I₂   •   U = U₁ + U₂   •   R = R₁ + R₂" },
    ],
    variants: ["Для n одинаковых резисторов: R = n · R₁"],
    variables: [
      { symbol: "I", meaning: "Сила тока во всех элементах одинакова", unit: "А" },
      { symbol: "U", meaning: "Общее напряжение равно сумме напряжений", unit: "В" },
      { symbol: "R", meaning: "Общее сопротивление равно сумме", unit: "Ом" },
    ],
    note: "Если перегорит один элемент цепи — ток прекратится во всей цепи (как в старой гирлянде).",
    important: true,
  },
  {
    id: "parallel-connection",
    number: "24",
    category: "current",
    categoryLabel: "Электрический ток",
    title: "Параллельное соединение проводников",
    expression: [
      { type: "text", value: "I = I₁ + I₂   •   U = U₁ = U₂   •   " },
      { type: "frac", num: "1", den: "R" },
      { type: "text", value: " = " },
      { type: "frac", num: "1", den: "R₁" },
      { type: "text", value: " + " },
      { type: "frac", num: "1", den: "R₂" },
    ],
    variants: [
      "Для двух резисторов: R = (R₁ · R₂) / (R₁ + R₂)",
      "Для n одинаковых: R = R₁ / n",
    ],
    variables: [
      { symbol: "U", meaning: "Напряжение на всех ветвях одинаково", unit: "В" },
      { symbol: "I", meaning: "Общий ток равен сумме токов в ветвях", unit: "А" },
      { symbol: "R", meaning: "Общее сопротивление всегда меньше наименьшего из Rᵢ", unit: "Ом" },
    ],
    note: "Именно так подключены все розетки и лампы в вашей квартире (220 В).",
    important: true,
  },
  {
    id: "electric-work",
    number: "25",
    category: "current",
    categoryLabel: "Электрический ток",
    title: "Работа электрического тока",
    expression: [
      { type: "text", value: "A = U · I · t  =  I² · R · t  =  " },
      { type: "frac", num: "U²", den: "R" },
      { type: "text", value: " · t" },
    ],
    variants: ["1 кВт·ч = 3 600 000 Дж = 3,6 МДж"],
    variables: [
      { symbol: "A", meaning: "Работа тока (потреблённая энергия)", unit: "Дж" },
      { symbol: "U, I, R", meaning: "Напряжение, ток, сопротивление", unit: "В, А, Ом" },
      { symbol: "t", meaning: "Время работы прибора", unit: "с" },
    ],
    note: "Измеряется электрическим счётчиком. На квитанциях энергию считают в кВт·ч.",
  },
  {
    id: "electric-power",
    number: "26",
    category: "current",
    categoryLabel: "Электрический ток",
    title: "Мощность электрического тока",
    expression: [
      { type: "text", value: "P = " },
      { type: "frac", num: "A", den: "t" },
      { type: "text", value: " = U · I = I² · R = " },
      { type: "frac", num: "U²", den: "R" },
    ],
    variants: ["I = P / U", "A = P · t"],
    variables: [
      { symbol: "P", meaning: "Электрическая мощность", unit: "Вт (Ватт)" },
      { symbol: "U", meaning: "Напряжение", unit: "В" },
      { symbol: "I", meaning: "Сила тока", unit: "А" },
    ],
    note: "Показывает, сколько энергии прибор тратит за 1 секунду (чайник ~2000 Вт, лампа ~10 Вт).",
    important: true,
  },
  {
    id: "joule-lenz",
    number: "27",
    category: "current",
    categoryLabel: "Электрический ток",
    title: "Закон Джоуля — Ленца и КПД электронагревателя",
    expression: [
      { type: "text", value: "Q = I² · R · t   •   η = " },
      { type: "frac", num: "Q_нагр", den: "A_тока" },
      { type: "text", value: " · 100%" },
    ],
    variants: ["Для чисто активного нагревателя: Q = U · I · t"],
    variables: [
      { symbol: "Q", meaning: "Количество теплоты, выделившееся в проводнике", unit: "Дж" },
      { symbol: "I, R, t", meaning: "Сила тока, сопротивление, время", unit: "А, Ом, с" },
      { symbol: "η", meaning: "КПД электрического нагревателя", unit: "%" },
    ],
    note: "Объясняет нагрев утюга, тостера, нити лампочки и опасность короткого замыкания.",
    important: true,
  },

  // 5. ЭЛЕКТРОМАГНИТНЫЕ ЯВЛЕНИЯ
  {
    id: "ampere-force",
    number: "28",
    category: "magnetism",
    categoryLabel: "Электромагнетизм",
    title: "Сила Ампера (действие магнитного поля на ток)",
    expression: [{ type: "text", value: "Fₐ = B · I · l · sin α" }],
    variants: ["Направление — по правилу левой руки"],
    variables: [
      { symbol: "Fₐ", meaning: "Сила Ампера", unit: "Н" },
      { symbol: "B", meaning: "Магнитная индукция", unit: "Тл (Тесла)" },
      { symbol: "I, l", meaning: "Сила тока и активная длина проводника", unit: "А, м" },
      { symbol: "α", meaning: "Угол между проводником и вектором B", unit: "град" },
    ],
    note: "Именно сила Ампера вращает ротор любого электродвигателя и двигает диффузор колонки.",
  },
  {
    id: "lorentz-force",
    number: "29",
    category: "magnetism",
    categoryLabel: "Электромагнетизм",
    title: "Сила Лоренца (действие поля на движущийся заряд)",
    expression: [{ type: "text", value: "Fₗ = |q| · v · B · sin α" }],
    variables: [
      { symbol: "Fₗ", meaning: "Сила Лоренца", unit: "Н" },
      { symbol: "q, v", meaning: "Модуль заряда и скорость частицы", unit: "Кл, м/с" },
      { symbol: "B", meaning: "Магнитная индукция", unit: "Тл" },
    ],
    note: "Магнитное поле Земли отклоняет солнечный ветер силой Лоренца, вызывая полярные сияния.",
  },
  {
    id: "magnetic-flux",
    number: "30",
    category: "magnetism",
    categoryLabel: "Электромагнетизм",
    title: "Магнитный поток",
    expression: [{ type: "text", value: "Φ = B · S · cos α" }],
    variables: [
      { symbol: "Φ", meaning: "Магнитный поток через контур", unit: "Вб (Вебер)" },
      { symbol: "B", meaning: "Магнитная индукция", unit: "Тл" },
      { symbol: "S", meaning: "Площадь контура", unit: "м²" },
      { symbol: "α", meaning: "Угол между вектором B и нормалью к контуру", unit: "град" },
    ],
    note: "Изменение магнитного потока рождает индукционный ток в генераторах электростанций.",
  },

  // 6. СВЕТОВЫЕ ЯВЛЕНИЯ И ОПТИКА
  {
    id: "light-speed",
    number: "31",
    category: "optics",
    categoryLabel: "Световые явления",
    title: "Прямолинейное распространение и скорость света",
    expression: [{ type: "text", value: "s = c · t" }],
    variants: ["c ≈ 3 · 10⁸ м/с = 300 000 км/с"],
    variables: [
      { symbol: "s", meaning: "Расстояние, пройденное светом в вакууме", unit: "м" },
      { symbol: "c", meaning: "Скорость света в вакууме", unit: "м/с" },
      { symbol: "t", meaning: "Время распространения", unit: "с" },
    ],
    note: "От Солнца до Земли свет долетает примерно за 8 минут 20 секунд.",
  },
  {
    id: "reflection-law",
    number: "32",
    category: "optics",
    categoryLabel: "Световые явления",
    title: "Закон отражения света и плоские зеркала",
    expression: [
      { type: "text", value: "α = β   •   N = " },
      { type: "frac", num: "360°", den: "φ" },
      { type: "text", value: " − 1" },
    ],
    variables: [
      { symbol: "α", meaning: "Угол падения (от перпендикуляра к поверхности!)", unit: "град" },
      { symbol: "β", meaning: "Угол отражения", unit: "град" },
      { symbol: "N, φ", meaning: "Число изображений между зеркалами под углом φ", unit: "шт., град" },
    ],
    note: "Углы всегда отсчитывают от нормали (перпендикуляра), а не от самой поверхности зеркала.",
    important: true,
  },
  {
    id: "refractive-index",
    number: "33",
    category: "optics",
    categoryLabel: "Световые явления",
    title: "Абсолютный показатель преломления среды",
    expression: [
      { type: "text", value: "n = " },
      { type: "frac", num: "c", den: "v" },
    ],
    variants: ["v = c / n", "Для воздуха n ≈ 1; воды n ≈ 1,33; стекла n ≈ 1,5"],
    variables: [
      { symbol: "n", meaning: "Абсолютный показатель преломления", unit: "—" },
      { symbol: "c", meaning: "Скорость света в вакууме", unit: "м/с" },
      { symbol: "v", meaning: "Скорость света в данной среде", unit: "м/с" },
    ],
    note: "Показывает, во сколько раз свет замедляется при попадании из вакуума в среду.",
  },
  {
    id: "snell-law",
    number: "34",
    category: "optics",
    categoryLabel: "Световые явления",
    title: "Закон преломления света (закон Снеллиуса)",
    expression: [
      { type: "frac", num: "sin α", den: "sin γ" },
      { type: "text", value: " = n" },
      { type: "sub", base: "", script: "21" },
      { type: "text", value: " = " },
      { type: "frac", num: "n₂", den: "n₁" },
    ],
    variants: ["n₁ · sin α = n₂ · sin γ"],
    variables: [
      { symbol: "α", meaning: "Угол падения", unit: "град" },
      { symbol: "γ", meaning: "Угол преломления", unit: "град" },
      { symbol: "n₁, n₂", meaning: "Показатели преломления 1-й и 2-й сред", unit: "—" },
    ],
    note: "Объясняет, почему ложка в стакане с водой кажется надломленной, а бассейн — мельче.",
  },
  {
    id: "lens-power",
    number: "35",
    category: "optics",
    categoryLabel: "Световые явления",
    title: "Оптическая сила тонкой линзы",
    expression: [
      { type: "text", value: "D = " },
      { type: "frac", num: "1", den: "F" },
    ],
    variants: ["F = 1 / D", "Собирающая линза: D > 0", "Рассеивающая линза: D < 0"],
    variables: [
      { symbol: "D", meaning: "Оптическая сила линзы", unit: "дптр (диоптрия)" },
      { symbol: "F", meaning: "Фокусное расстояние линзы", unit: "м" },
    ],
    note: "F обязательно переводят в метры! Например, F = 20 см = 0,2 м ⇒ D = 5 дптр.",
    important: true,
  },
  {
    id: "thin-lens-formula",
    number: "36",
    category: "optics",
    categoryLabel: "Световые явления",
    title: "Формула тонкой линзы и линейное увеличение",
    expression: [
      { type: "frac", num: "1", den: "F" },
      { type: "text", value: " = " },
      { type: "frac", num: "1", den: "d" },
      { type: "text", value: " + " },
      { type: "frac", num: "1", den: "f" },
      { type: "text", value: "   •   Γ = " },
      { type: "frac", num: "H", den: "h" },
      { type: "text", value: " = " },
      { type: "frac", num: "f", den: "d" },
    ],
    variants: [
      "Для рассеивающей линзы: −1/F = 1/d − 1/f",
      "Для мнимого изображения ставится минус перед 1/f",
    ],
    variables: [
      { symbol: "F", meaning: "Фокусное расстояние линзы", unit: "м" },
      { symbol: "d", meaning: "Расстояние от предмета до линзы", unit: "м" },
      { symbol: "f", meaning: "Расстояние от линзы до изображения", unit: "м" },
      { symbol: "Γ (или k)", meaning: "Линейное увеличение линзы (H — изображ., h — предмет)", unit: "—" },
    ],
    note: "Знаки: F > 0 у собирающей, F < 0 у рассеивающей; f > 0 у действительного изображения, f < 0 у мнимого.",
    important: true,
  },
];

export const PHYSICS_CONSTANTS_8: PhysicsConstant[] = [
  {
    symbol: "c_воды",
    name: "Удельная теплоёмкость воды",
    value: "4200",
    unit: "Дж/(кг·°C)",
    context: "Одна из самых высоких в природе — поэтому океаны сглаживают климат",
  },
  {
    symbol: "c_льда",
    name: "Удельная теплоёмкость льда",
    value: "2100",
    unit: "Дж/(кг·°C)",
    context: "Нагрев льда от отрицательной температуры до 0 °C",
  },
  {
    symbol: "c_железа / меди",
    name: "Теплоёмкость железа / меди",
    value: "460 / 400",
    unit: "Дж/(кг·°C)",
    context: "Металлы нагреваются почти в 10 раз быстрее воды",
  },
  {
    symbol: "λ_льда",
    name: "Удельная теплота плавления льда",
    value: "3,4 · 10⁵",
    unit: "Дж/кг",
    context: "Столько тепла нужно, чтобы растопить 1 кг льда при 0 °C",
  },
  {
    symbol: "L_воды",
    name: "Удельная теплота парообразования воды",
    value: "2,3 · 10⁶",
    unit: "Дж/кг",
    context: "Для превращения 1 кг кипятка при 100 °C в пар",
  },
  {
    symbol: "q_бензина",
    name: "Удельная теплота сгорания бензина",
    value: "4,6 · 10⁷",
    unit: "Дж/кг",
    context: "Природный газ ≈ 4,4·10⁷, каменный уголь ≈ 2,7·10⁷, сухие дрова ≈ 1,0·10⁷",
  },
  {
    symbol: "e",
    name: "Элементарный электрический заряд",
    value: "1,6 · 10⁻¹⁹",
    unit: "Кл",
    context: "Модуль заряда одного электрона или протона",
  },
  {
    symbol: "k",
    name: "Постоянная закона Кулона",
    value: "9 · 10⁹",
    unit: "Н·м²/Кл²",
    context: "Коэффициент пропорциональности в электростатике",
  },
  {
    symbol: "ε₀",
    name: "Электрическая постоянная",
    value: "8,85 · 10⁻¹²",
    unit: "Ф/м",
    context: "Формула ёмкости плоского конденсатора",
  },
  {
    symbol: "ρ_меди",
    name: "Удельное сопротивление меди",
    value: "0,017",
    unit: "Ом·мм²/м",
    context: "Алюминий — 0,028; железо — 0,10; нихром — 1,10 Ом·мм²/м",
  },
  {
    symbol: "c",
    name: "Скорость света в вакууме",
    value: "3 · 10⁸",
    unit: "м/с",
    context: "Предельная скорость передачи взаимодействий во Вселенной",
  },
  {
    symbol: "g",
    name: "Ускорение свободного падения",
    value: "9,8 (≈ 10)",
    unit: "м/с²",
    context: "Встречается при расчётах веса и механической работы",
  },
];
