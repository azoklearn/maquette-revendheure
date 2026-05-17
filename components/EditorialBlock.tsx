import Image from "next/image";
import { SectionLabel } from "./SectionLabel";
import { AnimatedInkText } from "./AnimatedInkText";

export function EditorialBlock() {
  return (
    <section id="journal" className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24">
      <SectionLabel kicker="Extrait du journal" number="ARCHIVES / 1962" />

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
        <div className="image-frame scratched relative min-h-[420px] lg:min-h-[680px]">
          <Image
            src="/images/editorial-storefront.png"
            alt="Devanture parisienne d'horloger en photographie noire et blanche"
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="image-print object-cover transition-transform duration-[1800ms] ease-out hover:scale-[1.02]"
          />
        </div>

        <article className="flex flex-col justify-between border-y print-rule py-7 lg:py-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-news text-[rgba(11,11,11,0.66)]">
              <AnimatedInkText text="RUE DES HEURES DISPARUES" stagger={0.012} y={4} blur={1} />
            </p>
            <h2 className="ink-bleed mt-6 font-display text-7xl uppercase leading-[0.88] md:text-8xl lg:text-9xl">
              <AnimatedInkText
                text={["LES MONTRES", "QUE L'ON CACHE"]}
                stagger={0.022}
                y={14}
                blur={4}
              />
            </h2>
          </div>

          <div className="mt-10 grid gap-8 border-t print-rule pt-8 md:grid-cols-2 lg:grid-cols-1">
            <p className="font-type text-base leading-8 text-[rgba(11,11,11,0.77)]">
              <AnimatedInkText
                text="Chaque pièce arrive avec une trace: le pli d'un poignet, une rayure de comptoir, une minute qui a résisté aux modes. Nous ne cherchons pas l'objet parfait. Nous cherchons celui qui a déjà traversé une nuit."
                stagger={0.004}
                y={3}
                blur={1}
              />
            </p>
            <p className="font-serif text-2xl leading-9 text-[rgba(11,11,11,0.78)]">
              <AnimatedInkText
                text="LE_REVENDHEURE publie ses archives comme un journal confidentiel: tirages limités, provenance vérifiée, photographies sans éclat superflu, et le silence exact d'une maison indépendante."
                stagger={0.004}
                y={3}
                blur={1}
              />
            </p>
          </div>

          <a
            href="#archives"
            className="type-button mt-10 inline-flex w-fit border border-[#0b0b0b] bg-[#0b0b0b] px-7 py-4 font-mono text-[11px] uppercase tracking-news !text-[#efe7dc] hover:bg-transparent hover:!text-[#0b0b0b]"
          >
            <AnimatedInkText text="LIRE LES ARCHIVES" stagger={0.012} y={3} blur={1} />
          </a>
        </article>
      </div>
    </section>
  );
}
