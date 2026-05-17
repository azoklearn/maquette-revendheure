"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const lines = ["LE", "_REVENDHEURE"];
const motto = ["LE TEMPS NE SE PORTE PAS.", "IL SE REVENDIQUE."];

const titleContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.28
    }
  }
};

const titleLetter: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.62, ease: "easeOut" }
  }
};

const typeContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
      delayChildren: 1.2
    }
  }
};

const typeLetter: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.16 }
  }
};

export function AnimatedInkTitle() {
  return (
    <div>
      <motion.h1
        variants={titleContainer}
        initial="hidden"
        animate="visible"
        className="font-display ink-bleed text-[3.35rem] uppercase leading-[0.82] text-[#efe7dc] min-[380px]:text-[4rem] sm:text-9xl md:text-[9.5rem] lg:text-[10.5rem] xl:text-[11.25rem]"
        aria-label="LE_REVENDHEURE"
      >
        {lines.map((line) => (
          <span key={line} className="block overflow-hidden whitespace-nowrap">
            {line.split("").map((letter, index) => (
              <motion.span
                key={`${line}-${letter}-${index}`}
                variants={titleLetter}
                className="inline-block"
                aria-hidden="true"
              >
                {letter}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.h1>

      <motion.p
        variants={typeContainer}
        initial="hidden"
        animate="visible"
        className="mt-8 max-w-[28ch] font-type text-xl uppercase leading-8 text-[#efe7dc] md:mt-10 md:text-3xl md:leading-10"
      >
        {motto.map((line) => (
          <span key={line} className="block">
            {line.split(" ").map((word, wordIndex) => (
              <span key={`${line}-${word}-${wordIndex}`} className="mr-[0.34em] inline-block whitespace-nowrap">
                {word.split("").map((letter, letterIndex) => (
                  <motion.span
                    key={`${line}-${word}-${letter}-${letterIndex}`}
                    variants={typeLetter}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </span>
        ))}
      </motion.p>
    </div>
  );
}
