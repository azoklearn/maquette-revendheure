import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { AnimatedInkText } from "@/components/AnimatedInkText";
import { getWatchBySlug, watches } from "@/lib/watches";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return watches.map((watch) => ({ slug: watch.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const watch = getWatchBySlug(slug);

  if (!watch) {
    return {
      title: "Archive introuvable | LE_REVENDHEURE"
    };
  }

  return {
    title: `${watch.model} ${watch.year} | LE_REVENDHEURE`,
    description: watch.archive
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const watch = getWatchBySlug(slug);

  if (!watch) {
    notFound();
  }

  const specs = [
    ["RÉFÉRENCE", watch.reference],
    ["ANNÉE", watch.year],
    ["MOUVEMENT", watch.movement],
    ["BOÎTIER", watch.case]
  ];

  return (
    <main className="paper-shell min-h-screen">
      <Header />

      <section className="mx-auto grid max-w-[1600px] gap-8 px-5 py-10 md:px-8 lg:min-h-[calc(100vh-73px)] lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <div className="flex flex-col justify-between border-y print-rule py-8">
          <div>
            <Link
              href="/#boutique"
              className="type-button inline-flex border border-[#0b0b0b] px-4 py-3 font-mono text-[10px] uppercase tracking-news"
            >
              <AnimatedInkText text="RETOUR" trigger="load" stagger={0.012} y={3} blur={1} />
            </Link>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-news text-[rgba(11,11,11,0.62)]">
              <AnimatedInkText
                text={`DOSSIER DE PIÈCE / ${watch.reference}`}
                trigger="load"
                delay={0.16}
                stagger={0.012}
                y={3}
                blur={1}
              />
            </p>
            <h1 className="ink-bleed mt-5 max-w-[8ch] font-display text-8xl uppercase leading-[0.86] md:text-[10rem]">
              <AnimatedInkText
                text={watch.model.split(" ")}
                trigger="load"
                delay={0.24}
                stagger={0.028}
                y={16}
                blur={5}
              />
            </h1>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-[0.6fr_1.4fr]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-news">
                <AnimatedInkText text="ANNÉE" trigger="load" delay={0.52} stagger={0.012} y={3} blur={1} />
              </p>
              <p className="mt-2 font-display text-7xl leading-none">
                <AnimatedInkText text={watch.year} trigger="load" delay={0.58} stagger={0.024} y={8} blur={2} />
              </p>
            </div>
            <p className="border-l print-rule pl-6 font-type text-lg uppercase leading-8 text-[rgba(11,11,11,0.72)]">
              <AnimatedInkText text={watch.archive} trigger="load" delay={0.72} stagger={0.006} y={3} blur={1} />
            </p>
          </div>
        </div>

        <div className="image-frame scratched relative min-h-[620px] lg:min-h-0">
          <Image
            src={watch.image}
            alt={`${watch.model}, montre ancienne ${watch.year}`}
            fill
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="image-print object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-8 border-t print-rule px-5 py-14 md:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-news text-[rgba(11,11,11,0.62)]">
            <AnimatedInkText text="NOTES DE CATALOGUE" stagger={0.012} y={3} blur={1} />
          </p>
          <h2 className="ink-bleed mt-5 font-display text-6xl uppercase leading-[0.9] md:text-8xl">
            <AnimatedInkText text={["PROVENANCE", "ET SILENCE"]} stagger={0.024} y={12} blur={4} />
          </h2>
        </div>

        <div className="grid gap-8">
          <p className="font-serif text-2xl leading-9 text-[rgba(11,11,11,0.78)]">
            <AnimatedInkText
              text={`${watch.note} Chaque détail est photographié, contrôlé et consigné avant publication. L'achat se fait sur demande, comme une archive que l'on consulte avant de la réclamer.`}
              stagger={0.004}
              y={3}
              blur={1}
            />
          </p>

          <dl className="grid border-t print-rule md:grid-cols-2">
            {specs.map(([label, value]) => (
              <div key={label} className="border-b print-rule py-5">
                <dt className="font-mono text-[10px] uppercase tracking-news text-[rgba(11,11,11,0.58)]">
                  <AnimatedInkText text={label} stagger={0.012} y={3} blur={1} />
                </dt>
                <dd className="mt-2 font-type text-sm uppercase leading-6">
                  <AnimatedInkText text={value} stagger={0.008} y={3} blur={1} />
                </dd>
              </div>
            ))}
          </dl>

          <a
            href="mailto:contact@le-revendheure.fr"
            className="type-button inline-flex w-fit border border-[#0b0b0b] bg-[#0b0b0b] px-7 py-4 font-mono text-[11px] uppercase tracking-news !text-[#efe7dc] hover:bg-transparent hover:!text-[#0b0b0b]"
          >
            <AnimatedInkText text="DEMANDER LE DOSSIER" stagger={0.012} y={3} blur={1} />
          </a>
        </div>
      </section>
    </main>
  );
}
