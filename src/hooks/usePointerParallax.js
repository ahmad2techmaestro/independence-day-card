import { useEffect, useRef } from "react";

/**
 * usePointerParallax — nudges the element it's attached to a few pixels
 * in response to global cursor movement, for a quiet sense of depth on
 * background elements. Writes directly to the element's style (no React
 * state, no re-renders) since this fires on every mousemove frame.
 * Inert on touch devices and when reduced motion is preferred.
 */
export function usePointerParallax({ strengthX = 20, strengthY = 20 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || prefersReduced) return;

    let frame = null;

    const handleMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${nx * strengthX}px, ${ny * strengthY}px, 0)`;
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
      el.style.transform = "";
    };
  }, [strengthX, strengthY]);

  return ref;
}
