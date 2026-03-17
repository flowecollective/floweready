"use client";

import { motion } from "framer-motion";

// 6 dots forming an abstract "F" — 3 top, 2 middle, 1 bottom
// ● ● ●
// ● ●
// ●
// Ordered bottom-to-top for fade-up animation
const DOTS = [
  // Bottom row (1 dot) — animates first
  { col: 0, row: 2 },
  // Middle row (2 dots)
  { col: 0, row: 1 },
  { col: 1, row: 1 },
  // Top row (3 dots) — animates last
  { col: 0, row: 0 },
  { col: 1, row: 0 },
  { col: 2, row: 0 },
];

interface AnimatedLogoProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

export default function AnimatedLogo({
  size = 28,
  animated = true,
  className = "",
}: AnimatedLogoProps) {
  const dotR = size / 9;
  const spacing = dotR * 3.6;
  const svgW = 2 * spacing + dotR * 2;
  const svgH = 2 * spacing + dotR * 2;

  function cx(col: number) {
    return col * spacing + dotR;
  }
  function cy(row: number) {
    return row * spacing + dotR;
  }

  if (!animated) {
    return (
      <svg
        width={svgW}
        height={svgH}
        viewBox={`0 0 ${svgW} ${svgH}`}
        className={className}
        aria-hidden="true"
      >
        {DOTS.map((d, i) => (
          <circle key={i} cx={cx(d.col)} cy={cy(d.row)} r={dotR} fill="#ceaa75" />
        ))}
      </svg>
    );
  }

  return (
    <motion.svg
      width={svgW}
      height={svgH}
      viewBox={`0 0 ${svgW} ${svgH}`}
      className={className}
      aria-hidden="true"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.1, delayChildren: 0.15 },
        },
      }}
    >
      {DOTS.map((d, i) => (
        <motion.circle
          key={i}
          cx={cx(d.col)}
          cy={cy(d.row)}
          r={dotR}
          fill="#ceaa75"
          variants={{
            hidden: { opacity: 0, y: 6, scale: 0.2 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
            },
          }}
        />
      ))}
    </motion.svg>
  );
}
