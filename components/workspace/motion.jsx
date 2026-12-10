"use client";

import { motion } from "framer-motion";
import { VStack } from "@astryxdesign/core/VStack";
import { Grid } from "@astryxdesign/core/Grid";

// Shared Framer Motion presets, applied to Astryx stacks through their `as` prop.
const ease = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
};

/** A page or panel that fades and rises in. */
export function Reveal({ children, gap = 6, ...props }) {
  return (
    <VStack as={motion.div} gap={gap} initial="hidden" animate="show" variants={fadeUp} {...props}>
      {children}
    </VStack>
  );
}

/** A grid whose cards come in one after another. Wrap each child in <RevealItem>. */
export function StaggerGrid({ children, columns, gap = 4 }) {
  return (
    <VStack as={motion.div} initial="hidden" animate="show" variants={stagger}>
      <Grid columns={columns} gap={gap}>
        {children}
      </Grid>
    </VStack>
  );
}

export function RevealItem({ children }) {
  return (
    <VStack as={motion.div} variants={fadeUp} whileHover={{ y: -3 }} transition={{ duration: 0.2 }}>
      {children}
    </VStack>
  );
}
