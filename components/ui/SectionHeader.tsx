"use client";

import { motion } from "framer-motion";
import { Badge } from "./Badge";

/**
 * SectionHeader
 * -------------
 * Header standard pour chaque section : badge + titre + sous-titre.
 * Animations au scroll en cascade.
 */
export function SectionHeader({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.4 }}
      >
        <Badge>{kicker}</Badge>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="mt-5 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl md:text-5xl"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-4 text-base text-white/65 text-balance sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
