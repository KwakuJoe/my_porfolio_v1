import { motion } from "motion/react";
import { Icon } from "@iconify/react";
import type { DesignCaseStudy, DesignScreen } from "@/data/designCaseStudies";

function Screen({ screen, solo = false }: { screen: DesignScreen; solo?: boolean }) {
  if (screen.device === "mobile") {
    return (
      <figure className={`flex flex-col gap-y-2 ${solo ? "w-full max-w-xs mx-auto" : ""}`}>
        <div className="rounded-[1.75rem] border-[6px] border-gray-900 dark:border-zinc-700 overflow-hidden bg-white shadow-sm max-h-[42rem] overflow-y-auto">
          <img src={screen.src} alt={screen.label} loading="lazy" className="w-full" />
        </div>
        <figcaption className="text-xs text-gray-400 dark:text-zinc-500 text-center">{screen.label}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="flex flex-col gap-y-2">
      <div className="rounded-2xl bg-gray-100 dark:bg-zinc-800 p-2">
        <div className="rounded-xl overflow-hidden shadow-sm">
          <div className="flex items-center gap-1 px-2 py-1 bg-gray-200 dark:bg-zinc-700 border-b border-gray-300 dark:border-zinc-600">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <span className="w-2 h-2 rounded-full bg-yellow-400" />
            <span className="w-2 h-2 rounded-full bg-green-400" />
          </div>
          <div className="max-h-[40rem] overflow-y-auto bg-white">
            <img src={screen.src} alt={screen.label} loading="lazy" className="w-full" />
          </div>
        </div>
      </div>
      <figcaption className="text-xs text-gray-400 dark:text-zinc-500 text-center">{screen.label}</figcaption>
    </figure>
  );
}

export default function DesignFlows({ study }: { study: DesignCaseStudy }) {
  if (study.flows.length === 0) return null;

  return (
    <div className="flex flex-col gap-y-6 md:px-10 px-5 md:py-10 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col gap-y-1"
      >
        <p className="text-gray-400 dark:text-zinc-500 text-sm">How It Works</p>
        <h3 className="text-2xl md:text-3xl font-bold">Key Flows &amp; Design Decisions</h3>
      </motion.div>

      <div className="flex flex-col">
        {study.flows.map((flow, index) => {
          const isMobilePair = flow.screens.every((s) => s.device === "mobile");
          return (
            <motion.div
              key={flow.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="grid md:grid-cols-12 grid-cols-1 gap-8 py-10 border-t border-gray-100 dark:border-zinc-900 first:border-t-0 first:pt-2"
            >
              <div className={`md:col-span-4 flex flex-col gap-y-4 md:sticky md:top-28 self-start ${index % 2 === 1 ? "md:order-2" : ""}`}>
                <span className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-semibold">
                  {index + 1}
                </span>
                <h4 className="text-xl md:text-2xl font-bold leading-snug">{flow.title}</h4>
                <p className="leading-7 text-gray-500 dark:text-zinc-400">{flow.description}</p>
                <ul className="flex flex-col gap-y-2.5">
                  {flow.points.map((point) => (
                    <li key={point} className="flex gap-x-2 text-sm text-gray-600 dark:text-zinc-300 leading-6">
                      <Icon icon="mdi:check-circle" className="w-4 h-4 mt-1 shrink-0 text-gray-900 dark:text-zinc-100" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`md:col-span-8 grid gap-5 ${isMobilePair && flow.screens.length > 1 ? "grid-cols-2" : "grid-cols-1"} ${index % 2 === 1 ? "md:order-1" : ""}`}>
                {flow.screens.map((screen) => (
                  <Screen key={screen.src + screen.label} screen={screen} solo={!isMobilePair || flow.screens.length === 1} />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
