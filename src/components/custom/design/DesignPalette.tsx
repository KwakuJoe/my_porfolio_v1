import { motion } from "motion/react";
import type { DesignCaseStudy } from "@/data/designCaseStudies";

export default function DesignPalette({ study }: { study: DesignCaseStudy }) {
  if (study.palette.length === 0) return null;

  return (
    <div className="grid md:grid-cols-12 grid-cols-1 gap-8 md:px-10 px-5 md:py-10 py-6 items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="md:col-span-5 flex flex-col gap-y-2"
      >
        <p className="text-gray-400 dark:text-zinc-500 text-sm">Visual Language</p>
        <h3 className="text-2xl md:text-3xl font-bold">Colour &amp; Style</h3>
        <p className="leading-7 text-gray-500 dark:text-zinc-400">{study.paletteNote}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        className="md:col-span-7 grid rounded-2xl overflow-hidden min-h-[12rem] border border-gray-100 dark:border-zinc-900"
        style={{ gridTemplateColumns: `repeat(${study.palette.length}, minmax(0, 1fr))` }}
        role="img"
        aria-label="Colour palette"
      >
        {study.palette.map((swatch) => (
          <div
            key={swatch.hex}
            className="flex items-end p-3 text-xs font-semibold"
            style={{ backgroundColor: swatch.hex, color: swatch.ink }}
          >
            {swatch.hex}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
