"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatedInkText } from "./AnimatedInkText";

const navItems = ["ACCUEIL", "ARCHIVES", "BOUTIQUE", "JOURNAL", "À PROPOS", "CONTACT"];
const navHref = (item: string) => {
  if (item === "ACCUEIL") {
    return "/";
  }

  return `/#${item
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll(" ", "-")}`;
};

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b print-rule bg-[rgba(239,231,220,0.88)] backdrop-blur-[2px]">
      <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 md:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <a
          href="/"
          className="font-display ink-bleed text-3xl leading-none tracking-soft md:text-4xl"
          aria-label="LE_REVENDHEURE accueil"
          onClick={() => setIsOpen(false)}
        >
          <AnimatedInkText text="LE_REVENDHEURE" trigger="load" stagger={0.026} y={4} blur={1} />
        </a>

        <nav className="hidden items-center gap-8 font-mono text-[11px] font-medium tracking-news lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={navHref(item)}
              className="transition-[letter-spacing,opacity] duration-500 hover:tracking-[0.36em] hover:opacity-70"
            >
              <AnimatedInkText text={item} trigger="load" delay={0.16} stagger={0.012} y={3} blur={1} />
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center gap-3 border print-rule bg-transparent font-mono text-[11px] uppercase tracking-news transition-colors duration-500 hover:bg-[#0b0b0b] hover:text-[#efe7dc] min-[430px]:w-auto min-[430px]:px-3 lg:hidden"
            aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="hidden min-[430px]:inline">{isOpen ? "FERMER" : "MENU"}</span>
            {isOpen ? <X size={15} strokeWidth={1.4} /> : <Menu size={15} strokeWidth={1.4} />}
          </button>
          <a
            href="/#boutique"
            className="flex h-9 w-9 items-center justify-center border print-rule bg-transparent transition-colors duration-500 hover:bg-[#0b0b0b] hover:text-[#efe7dc]"
            aria-label="Panier"
            onClick={() => setIsOpen(false)}
          >
            <ShoppingBag size={16} strokeWidth={1.4} />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.nav
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.36, ease: "easeOut" }}
            className="lg:hidden"
            aria-label="Navigation mobile"
          >
            <div className="border-t print-rule bg-[#efe7dc] px-5 py-5">
              <div className="grid border-y print-rule">
                {navItems.map((item, index) => (
                  <a
                    key={item}
                    href={navHref(item)}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between border-b print-rule py-4 font-display text-5xl uppercase leading-none last:border-b-0"
                  >
                    <AnimatedInkText text={item} trigger="load" delay={index * 0.04} stagger={0.014} y={7} blur={2} />
                    <span className="font-mono text-[10px] tracking-news text-[rgba(11,11,11,0.52)]">
                      0{index + 1}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
