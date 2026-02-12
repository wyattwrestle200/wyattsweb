import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
}

const SectionReveal = ({ children, className = "", direction = "up" }: SectionRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.3"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], direction === "up" ? [80, 0] : [0, 0]);
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === "left" ? [-80, 0] : direction === "right" ? [80, 0] : [0, 0]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y, x, scale }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default SectionReveal;
