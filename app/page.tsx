"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { EditorialBlock } from "@/components/EditorialBlock";
import { SectionLabel } from "@/components/SectionLabel";
import { WatchCard } from "@/components/WatchCard";
import { AnimatedInkTitle } from "@/components/AnimatedInkTitle";
import { AnimatedInkText } from "@/components/AnimatedInkText";
import { watches } from "@/lib/watches";

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <main id="top" className="paper-shell min-h-screen">
      <Header />

      <section className="relative min-h-[calc(100vh-65px)] overflow-hidden border-b print-rule px-5 py-7 md:px-8 md:py-10 lg:min-h-[calc(100vh-73px)]">
        <div className="image-frame scratched absolute inset-0">
          <Image
            src="/images/hero-portrait.png"
            alt="Portrait noir et blanc d'un homme élégant portant une montre vintage"
            fill
            priority
            sizes="100vw"
            className="image-print object-cover object-[66%_center] opacity-[0.78]"
          />
        </div>
        <div className="absolute inset-0 bg-[#0b0b0b]/42 mix-blend-multiply" />
        <div className="pointer-events-none absolute inset-0 bg-[url('/images/paper-texture.png')] bg-[length:620px_auto] opacity-20 mix-blend-screen" />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto flex min-h-[calc(100vh-121px)] max-w-[1600px] flex-col justify-between py-5 md:min-h-[calc(100vh-145px)] md:py-8 lg:min-h-[calc(100vh-153px)] lg:py-10"
        >
          <div>
            <div className="mb-6 flex max-w-4xl items-center justify-end border-y border-[#efe7dc]/42 py-3 font-mono text-[11px] uppercase tracking-news text-[#efe7dc]/80 md:mb-8">
              <span>GENÈVE</span>
            </div>
            <AnimatedInkTitle />
          </div>

          <div className="mt-10 grid max-w-5xl gap-6 border-t border-[#efe7dc]/42 pt-6 md:mt-12 md:grid-cols-[0.85fr_1.15fr] md:items-start md:gap-8 md:pt-8">
            <div className="hidden font-display text-8xl leading-none text-[#efe7dc] [writing-mode:vertical-rl] md:block md:text-9xl">
              <AnimatedInkText text="Nº001" trigger="load" delay={1.45} stagger={0.03} y={8} blur={2} />
            </div>
            <div className="border-l border-[#efe7dc]/42 pl-5 md:pl-6">
              <p className="mb-6 max-w-xl font-serif text-lg leading-7 text-[#efe7dc]/82 md:mb-7 md:text-xl md:leading-8">
                <AnimatedInkText
                  text="Catalogue rare de pièces mécaniques, photographies d'archives et notes confidentielles pour collectionneurs patients."
                  trigger="load"
                  delay={1.55}
                  stagger={0.006}
                  y={4}
                  blur={1}
                />
              </p>
              <a
                href="#boutique"
                className="type-button inline-flex border border-[#efe7dc] bg-[#0b0b0b] px-7 py-4 font-mono text-[11px] uppercase tracking-news !text-[#efe7dc] hover:bg-[#efe7dc] hover:!text-[#0b0b0b]"
              >
                <AnimatedInkText
                  text="DÉCOUVRIR LA SÉLECTION"
                  trigger="load"
                  delay={1.8}
                  stagger={0.012}
                  y={3}
                  blur={1}
                />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <section
        id="boutique"
        className="mx-auto max-w-[1600px] border-t print-rule px-5 py-16 md:px-8 md:py-24"
      >
        <SectionLabel kicker="Sélection mécanique" number="CATALOGUE / 003" />

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {watches.map((watch, index) => (
            <motion.div
              key={watch.model}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <WatchCard {...watch} />
            </motion.div>
          ))}
        </div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      >
        <EditorialBlock />
      </motion.div>

      <footer
        id="contact"
        className="relative border-t border-[#0b0b0b] bg-[#d8d0c4] px-5 py-12 md:px-8"
      >
        <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-news">
              <AnimatedInkText text="NEWSLETTER" stagger={0.012} y={3} blur={1} />
            </p>
            <h2 className="ink-bleed mt-5 max-w-[10ch] font-display text-7xl uppercase leading-[0.86] md:text-9xl">
              <AnimatedInkText text={["AVIS DE", "PARUTION"]} stagger={0.022} y={12} blur={4} />
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-10 border-y print-rule py-6">
            <form className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <label className="sr-only" htmlFor="email">
                Adresse email
              </label>
              <input
                id="email"
                type="email"
                placeholder="VOTRE ADRESSE"
                className="h-14 border border-[#0b0b0b] bg-transparent px-4 font-mono text-xs uppercase tracking-news outline-none placeholder:text-[rgba(11,11,11,0.55)]"
              />
              <button
                type="submit"
                className="type-button h-14 border border-[#0b0b0b] bg-[#0b0b0b] px-6 font-mono text-[11px] uppercase tracking-news text-[#efe7dc]"
              >
                <AnimatedInkText text="S'INSCRIRE" stagger={0.012} y={3} blur={1} />
              </button>
            </form>

            <div className="grid grid-cols-2 gap-8 font-mono text-[11px] uppercase leading-7 tracking-news md:grid-cols-4">
              <a href="#archives">
                <AnimatedInkText text="Archives" stagger={0.012} y={3} blur={1} />
              </a>
              <a href="#boutique">
                <AnimatedInkText text="Boutique" stagger={0.012} y={3} blur={1} />
              </a>
              <a href="#journal">
                <AnimatedInkText text="Journal" stagger={0.012} y={3} blur={1} />
              </a>
              <a href="#top">
                <AnimatedInkText text="Haut de page" stagger={0.012} y={3} blur={1} />
              </a>
            </div>

            <p className="font-type text-sm uppercase leading-6 text-[rgba(11,11,11,0.68)]">
              <AnimatedInkText
                text="© 2026 LE_REVENDHEURE. OBJETS MÉCANIQUES, PAPIERS ANCIENS, SÉLECTIONS CONFIDENTIELLES."
                stagger={0.004}
                y={3}
                blur={1}
              />
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
