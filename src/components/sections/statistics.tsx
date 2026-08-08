"use client";

import { motion } from "framer-motion";

export interface Statistic {
  value: string;
  label: string;
}

export interface StatisticsProps {
  stats: Statistic[];
}

/**
 * Statistics
 * ---------------------------------------------------------------
 * Simple proof-points grid (students taught, years of experience,
 * countries reached, etc.). Each item fades in with a small
 * stagger so the row reads left-to-right rather than popping in at
 * once.
 */
function Statistics({ stats }: StatisticsProps) {
  return (
    <section className="section-spacing bg-secondary">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-8 px-6 sm:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.3,
              ease: [0.4, 0, 0.2, 1],
              delay: index * 0.06,
            }}
            className="flex flex-col items-center gap-1 text-center"
          >
            <p className="text-h3 font-semibold text-primary">{stat.value}</p>
            <p className="text-small text-body">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export { Statistics };
