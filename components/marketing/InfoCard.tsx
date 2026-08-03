"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/motion/Reveal";
import { useTilt } from "@/lib/motion/useTilt";

interface InfoCardProps {
  title: string;
  description: string;
  /** Shown only where the items are a real sequence (e.g. About's "how it
   * works" steps) — omit for non-sequential items like trust pillars, since
   * numbering implies an order the content doesn't actually have. */
  index?: number;
  /** Stagger position within a grid — purely cosmetic entrance timing,
   * distinct from `index`'s display numbering. */
  revealIndex?: number;
}

export function InfoCard({ title, description, index, revealIndex = 0 }: InfoCardProps) {
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt();

  return (
    <Reveal delay={Math.min(revealIndex * 0.08, 0.4)} className="[perspective:1000px]">
      <motion.div
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={{ rotateX, rotateY }}
        className="border border-bone/20 bg-black/10 p-6 backdrop-blur-sm"
      >
        {typeof index === "number" ? (
          <span className="font-mono text-xs text-bone/70">
            {String(index).padStart(2, "0")}
          </span>
        ) : null}
        <h3 className="mt-2 font-serif text-lg text-bone">{title}</h3>
        <p className="mt-2 text-sm text-bone/70">{description}</p>
      </motion.div>
    </Reveal>
  );
}
