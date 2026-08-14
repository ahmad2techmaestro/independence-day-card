import { motion } from "framer-motion";
import Particles from "../Particles/Particles";
import { usePointerParallax } from "../../hooks/usePointerParallax";
import "./Background.css";

/**
 * Background — the dark luxury canvas: layered radial glows in saffron/green,
 * a fine noise/grain texture, and drifting particles. Purely decorative,
 * so it's aria-hidden and pointer-events: none.
 *
 * The glows drift a few pixels with the cursor on desktop (see
 * usePointerParallax) for a quiet sense of depth — inert on touch and
 * for reduced-motion users, and implemented without React state so
 * cursor movement never triggers a re-render.
 */
export default function Background() {
  const saffronParallax = usePointerParallax({
    strengthX: 26,
    strengthY: 26,
  });

  const greenParallax = usePointerParallax({
    strengthX: -20,
    strengthY: -20,
  });

  return (
    <div className="bg-root" aria-hidden="true">
      <div ref={saffronParallax} className="bg-glow-parallax">
        <motion.div
          className="bg-glow bg-glow--saffron"
          animate={{
            opacity: [0.5, 0.85, 0.5],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div ref={greenParallax} className="bg-glow-parallax">
        <motion.div
          className="bg-glow bg-glow--green"
          animate={{
            opacity: [0.4, 0.7, 0.4],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.2,
          }}
        />
      </div>

      <div className="bg-vignette" />
      <div className="bg-grain" />

      <Particles />
    </div>
  );
}