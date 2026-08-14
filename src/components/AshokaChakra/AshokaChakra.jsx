import { motion } from "framer-motion";
import "./AshokaChakra.css";

/**
 * AshokaChakra — a 24-spoke wheel rendered as a fine engraved medallion.
 * Used as a slow-rotating halo behind the profile photo (the page's
 * signature element) rather than a literal flag graphic.
 *
 * size: pixel diameter, tone: "gold" | "navy" | "ghost"
 */
export default function AshokaChakra({ size = 260, tone = "gold", spin = true, className = "" }) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * (360 / 24));
  const strokeColor =
    tone === "navy" ? "var(--chakra-blue)" : tone === "ghost" ? "rgba(255,255,255,0.5)" : "var(--gold-bright)";

  return (
    <motion.svg
      className={`chakra-svg ${className}`}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      animate={spin ? { rotate: 360 } : {}}
      transition={spin ? { duration: 40, repeat: Infinity, ease: "linear" } : {}}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="94" fill="none" stroke={strokeColor} strokeWidth="1.4" opacity="0.9" />
      <circle cx="100" cy="100" r="80" fill="none" stroke={strokeColor} strokeWidth="0.8" opacity="0.55" />
      <circle cx="100" cy="100" r="14" fill="none" stroke={strokeColor} strokeWidth="1.4" opacity="0.9" />
      {spokes.map((angle, i) => (
        <line
          key={i}
          x1="100"
          y1="100"
          x2="100"
          y2="22"
          stroke={strokeColor}
          strokeWidth={i % 2 === 0 ? 1.4 : 0.9}
          opacity={i % 2 === 0 ? 0.85 : 0.45}
          transform={`rotate(${angle} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="3.2" fill={strokeColor} opacity="0.9" />
    </motion.svg>
  );
}
