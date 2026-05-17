import Image from "next/image";
import Link from "next/link";
import { AnimatedInkText } from "./AnimatedInkText";

type WatchCardProps = {
  slug: string;
  image: string;
  model: string;
  year: string;
  note: string;
};

export function WatchCard({ slug, image, model, year, note }: WatchCardProps) {
  return (
    <article className="group border-t print-rule pt-5">
      <Link href={`/boutique/${slug}`} className="image-frame scratched relative block aspect-square">
        <Image
          src={image}
          alt={`${model}, montre ancienne ${year}`}
          fill
          sizes="(min-width: 1024px) 24vw, 100vw"
          className="image-print object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="grid grid-cols-[1fr_auto] gap-5 border-b print-rule py-5">
        <div>
          <Link href={`/boutique/${slug}`}>
            <h3 className="font-display ink-bleed text-4xl uppercase leading-[0.92] md:text-5xl">
              <AnimatedInkText text={model} stagger={0.022} y={10} blur={3} />
            </h3>
          </Link>
          <p className="mt-3 max-w-[27ch] font-type text-sm leading-6 text-[rgba(11,11,11,0.72)]">
            <AnimatedInkText text={note} stagger={0.006} y={3} blur={1} />
          </p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[11px] uppercase tracking-news">
            <AnimatedInkText text="ANNÉE" stagger={0.012} y={3} blur={1} />
          </p>
          <p className="mt-2 font-display text-4xl leading-none">
            <AnimatedInkText text={year} stagger={0.02} y={6} blur={2} />
          </p>
        </div>
      </div>

      <Link
        href={`/boutique/${slug}`}
        className="type-button mt-5 inline-flex border border-[#0b0b0b] px-5 py-3 font-mono text-[11px] uppercase tracking-news"
      >
        <AnimatedInkText text="VOIR" stagger={0.014} y={3} blur={1} />
      </Link>
    </article>
  );
}
