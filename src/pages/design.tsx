import { useRef } from "react";
import { motion, type Variants, useInView } from "motion/react";
import { Icon } from "@iconify/react";
import { Link } from "react-router";
import { designCaseStudies } from "@/data/designCaseStudies";
import Divider from "@/components/custom/Divider";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Design() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <div className="flex flex-col w-full min-h-screen">
      <div className="md:h-20 h-28" />
      <Divider />

      <motion.div
        ref={ref}
        className="flex flex-col w-full border-x border-gray-100 dark:border-zinc-900"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="flex flex-col gap-y-2 md:px-10 px-5 md:pt-10 pt-6 pb-8">
          <motion.h1 variants={itemVariants} className="md:text-5xl text-3xl font-bold">
            UI/UX Design
          </motion.h1>
          <motion.p variants={itemVariants} className="text-sm text-gray-500 dark:text-zinc-400 max-w-2xl">
            Product design case studies: the problem, the flows I designed in Figma, and the decisions behind each screen. As a
            developer too, I design with real data, edge cases and the build in mind.
          </motion.p>
        </div>

        <Divider />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:px-10 px-5 py-8">
          {designCaseStudies.map((study) => (
            <motion.div
              key={study.slug}
              variants={itemVariants}
              whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            >
              <Link to={`/design/${study.slug}`} className="group flex flex-col gap-y-3 cursor-pointer">
                <div className="relative w-full aspect-4/3 rounded-2xl bg-gray-100 dark:bg-zinc-800 p-2 flex flex-col">
                  <div className="relative flex-1 rounded-xl overflow-hidden shadow-sm">
                    <div className="flex items-center gap-1 px-2 py-1 bg-gray-200 dark:bg-zinc-700 border-b border-gray-300 dark:border-zinc-600">
                      <span className="w-2 h-2 rounded-full bg-red-400" />
                      <span className="w-2 h-2 rounded-full bg-yellow-400" />
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                    </div>
                    <img
                      src={study.cardImage}
                      alt={study.name}
                      className="object-cover object-top w-full h-[calc(100%-1.25rem)] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold shadow-sm bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-700 text-gray-800 dark:text-zinc-100">
                    <Icon icon="solar:figma-bold" className="text-sm" />
                    Case study
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-400 dark:text-zinc-500 font-medium tracking-wide uppercase">
                  <span>{study.year}</span>
                  <span className="inline-flex items-center gap-1">
                    <Icon icon="mdi:palette-outline" className="text-sm" />
                    {study.category}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-gray-900 dark:text-zinc-100 leading-snug group-hover:underline underline-offset-2 transition-all">
                  {study.name}
                </h2>

                <p className="text-sm text-gray-500 dark:text-zinc-400 leading-relaxed line-clamp-3">{study.cardDescription}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Divider />
    </div>
  );
}
