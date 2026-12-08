import type { MathToken } from "@/data/formulas8";

interface FormulaMathProps {
  tokens: MathToken[];
  className?: string;
}

export function FormulaMath({ tokens, className = "" }: FormulaMathProps) {
  return (
    <span
      className={`inline-flex flex-wrap items-center gap-x-0.5 font-editorial text-xl sm:text-2xl tracking-tight text-[#121413] leading-none ${className}`}
    >
      {tokens.map((token, idx) => {
        if (token.type === "frac") {
          return (
            <span
              key={idx}
              className="inline-flex flex-col items-center justify-center align-middle mx-1 text-[0.72em] leading-[1.15]"
            >
              <span className="px-1 pb-[2px] border-b border-current font-medium">
                {token.num}
              </span>
              <span className="px-1 pt-[2px] font-medium">{token.den}</span>
            </span>
          );
        }

        if (token.type === "sub") {
          return (
            <span key={idx} className="inline-flex items-baseline">
              {token.base}
              <sub className="text-[0.62em] ml-[1px] font-sans font-semibold">
                {token.script}
              </sub>
            </span>
          );
        }

        if (token.type === "sup") {
          return (
            <span key={idx} className="inline-flex items-baseline">
              {token.base}
              <sup className="text-[0.62em] ml-[1px] font-sans font-semibold">
                {token.script}
              </sup>
            </span>
          );
        }

        return (
          <span key={idx} className="whitespace-pre-wrap">
            {token.value}
          </span>
        );
      })}
    </span>
  );
}
