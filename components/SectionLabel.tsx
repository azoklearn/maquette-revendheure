import { AnimatedInkText } from "./AnimatedInkText";

type SectionLabelProps = {
  kicker: string;
  number: string;
};

export function SectionLabel({ kicker, number }: SectionLabelProps) {
  return (
    <div className="mb-7 flex items-center justify-between border-y print-rule py-3 font-mono text-[11px] uppercase tracking-news text-[rgba(11,11,11,0.74)]">
      <span>
        <AnimatedInkText text={kicker} stagger={0.012} y={3} blur={1} />
      </span>
      <span>
        <AnimatedInkText text={number} stagger={0.012} y={3} blur={1} />
      </span>
    </div>
  );
}
