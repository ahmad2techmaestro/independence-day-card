import { useId } from "react";
import { motion } from "framer-motion";
import "./AnimatedFlag.css";

/**
 * AnimatedFlag — a small fluttering tricolour pennant with the Ashoka
 * Chakra in its white band. The top/bottom edges morph between hand
 * -tuned path keyframes to read as cloth caught in a breeze, rather
 * than a static rectangle.
 */

const WAVE_PATHS = [
  "M4,10 C30,2 70,2 116,10 C118,26 118,46 116,62 C70,70 30,70 4,62 C2,46 2,26 4,10 Z",
  "M4,14 C30,20 70,20 116,14 C118,30 118,42 116,58 C70,52 30,52 4,58 C2,42 2,30 4,14 Z",
  "M4,10 C30,2 70,2 116,10 C118,26 118,46 116,62 C70,70 30,70 4,62 C2,46 2,26 4,10 Z",
];

export default function AnimatedFlag({ className = "" }) {
  // Unique per mount so this component stays safe to render more than
  // once on the same page — duplicate SVG ids are invalid HTML and
  // clip-path/fill references would resolve unpredictably. Colons are
  // stripped from React's default useId() format: some Safari versions
  // are unreliable resolving url(#id) fragment references when the id
  // contains a colon, so plain alphanumerics are safest here.
  const uid = useId().replace(/:/g, "");
  const clipId = `${uid}-flag-clip`;
  const sheenId = `${uid}-flag-sheen`;

  return (
    <div className={`flag-wrap ${className}`}>
      <motion.div
        className="flag-pole-shadow"
        animate={{ rotate: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 120 72" className="flag-svg" role="img" aria-label="Indian flag">
          <defs>
            <clipPath id={clipId}>
              <motion.path
                d={WAVE_PATHS[0]}
                animate={{ d: WAVE_PATHS }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
              />
            </clipPath>
            <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g clipPath={`url(#${clipId})`}>
            <rect x="0" y="0" width="120" height="24" fill="#FF9933" />
            <rect x="0" y="24" width="120" height="24" fill="#F5F2EA" />
            <rect x="0" y="48" width="120" height="24" fill="#138808" />

            <g stroke="#16376e" strokeWidth="0.5">
              <circle cx="60" cy="36" r="9" fill="none" strokeWidth="0.9" />
              <circle cx="60" cy="36" r="1.6" fill="#16376e" stroke="none" />
              {Array.from({ length: 24 }, (_, i) => (
                <line
                  key={i}
                  x1="60"
                  y1="36"
                  x2="60"
                  y2="27.3"
                  transform={`rotate(${i * 15} 60 36)`}
                  opacity="0.9"
                />
              ))}
            </g>

            <motion.rect
              x="-40"
              y="0"
              width="40"
              height="72"
              fill={`url(#${sheenId})`}
              animate={{ x: [-40, 140] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
            />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
