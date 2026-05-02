import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/utils/cn";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  /** Direction the section fades in from */
  direction?: "up" | "down" | "left" | "right";
  /** Use a custom background */
  bg?: "default" | "alt" | "dark";
}

const directionMap = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: -40 },
  right: { x: 40 },
};

const bgClasses = {
  default: "bg-[var(--color-bg)]",
  alt: "bg-[var(--color-bg-secondary)]",
  dark: "bg-[var(--color-surface)]",
};

export default function SectionWrapper({
  children,
  className,
  id,
  direction = "up",
  bg = "default",
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, ...directionMap[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        "theme-transition px-4 py-20 sm:px-6 md:py-28 lg:px-8",
        bgClasses[bg],
        className,
      )}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </motion.section>
  );
}
