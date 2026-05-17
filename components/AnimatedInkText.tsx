"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

type AnimatedInkTextProps = {
  text: string | string[];
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: "load" | "view";
  y?: number;
  blur?: number;
};

export function AnimatedInkText({
  text,
  className,
  delay = 0,
  stagger = 0.018,
  trigger = "view",
  y = 8,
  blur = 2
}: AnimatedInkTextProps) {
  const lines = Array.isArray(text) ? text : [text];
  const label = lines.join(" ");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stagger
      }
    }
  };

  const letter: Variants = {
    hidden: { opacity: 0, y, filter: `blur(${blur}px)` },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.36, ease: "easeOut" }
    }
  };

  const triggerProps =
    trigger === "load"
      ? { animate: "visible" as const }
      : {
          whileInView: "visible" as const,
          viewport: { once: true, margin: "-10% 0px -10% 0px" }
        };

  return (
    <motion.span
      aria-label={label}
      className={className}
      initial="hidden"
      variants={container}
      {...triggerProps}
    >
      {lines.map((line, lineIndex) => (
        <span key={`${line}-${lineIndex}`} className={lines.length > 1 ? "block" : undefined}>
          {line.split(" ").map((word, wordIndex) => (
            <span
              key={`${line}-${word}-${wordIndex}`}
              className="mr-[0.34em] inline-block whitespace-nowrap"
              aria-hidden="true"
            >
              {word.split("").map((character, characterIndex) => (
                <motion.span
                  key={`${line}-${word}-${character}-${characterIndex}`}
                  className="inline-block"
                  variants={letter}
                >
                  {character}
                </motion.span>
              ))}
            </span>
          ))}
        </span>
      ))}
    </motion.span>
  );
}
