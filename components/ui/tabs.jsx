"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Based on Aceternity UI's Tabs. The sliding pill is kept; the stacked-card
// content effect is replaced with a simple fade-in of the active tab only.
// Tabs without `content` just render the pill row (the grid lives outside).
export const Tabs = ({
  tabs,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
}) => {
  const [active, setActive] = useState(tabs[0]);

  return (
    <>
      <div
        role="tablist"
        className={cn(
          "flex w-full max-w-full flex-row items-center justify-start",
          containerClassName,
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.value}
            role="tab"
            aria-selected={active.value === tab.value}
            onClick={() => setActive(tab)}
            className={cn("relative rounded-full px-4 py-2", tabClassName)}
          >
            {active.value === tab.value && (
              <motion.div
                layoutId="clickedbutton"
                transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                className={cn(
                  "absolute inset-0 rounded-full bg-brand",
                  activeTabClassName,
                )}
              />
            )}

            <span
              className={cn(
                "relative block text-ink transition-colors duration-300",
                active.value === tab.value && "text-white",
              )}
            >
              {tab.title}
            </span>
          </button>
        ))}
      </div>

      {active.content && (
        <FadeInDiv
          key={active.value}
          active={active}
          className={cn("mt-10", contentClassName)}
        />
      )}
    </>
  );
};

export const FadeInDiv = ({ className, active }) => {
  return (
    <motion.div
      role="tabpanel"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={className}
    >
      {active.content}
    </motion.div>
  );
};
