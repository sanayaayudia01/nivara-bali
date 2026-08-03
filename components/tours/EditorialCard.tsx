"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/motion/Reveal";
import { Link } from "@/i18n/navigation";
import { useTilt } from "@/lib/motion/useTilt";

interface EditorialCardProps {
  href: string;
  title: string;
  hook: string;
  revealIndex?: number;
}

/**
 * The image-free card shared by every destination's curated activities and
 * the Custom Itinerary journey cards. Photography is reserved for the six
 * homepage hero destinations only — everywhere else leans on typography,
 * generous space, and a quiet hover moment (a growing gold rule, not a
 * photo) to carry the same premium-editorial signal an image used to.
 */
export function EditorialCard({ href, title, hook, revealIndex = 0 }: EditorialCardProps) {
  const { rotateX, rotateY, onPointerMove, onPointerLeave } = useTilt();

  return (
    <Reveal delay={Math.min(revealIndex * 0.08, 0.4)}>
      <Link
        href={href}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="group block [perspective:1000px]"
      >
        <motion.div
          style={{ rotateX, rotateY }}
          className="border border-bone/20 bg-black/10 p-9 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.25)] backdrop-blur-sm transition-all duration-300 hover:border-gold/60 hover:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.4)]"
        >
          <span className="block h-px w-8 bg-gold/50 transition-all duration-300 group-hover:w-14 group-hover:bg-gold" />
          <h3 className="mt-5 font-serif text-xl text-bone">{title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-bone/70">{hook}</p>
          <span className="mt-5 inline-block text-xs uppercase tracking-wide text-bone/50 transition-colors group-hover:text-gold">
            →
          </span>
        </motion.div>
      </Link>
    </Reveal>
  );
}
