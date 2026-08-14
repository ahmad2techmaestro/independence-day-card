import { useEffect, useRef } from "react";

/**
 * usePointerTilt — drives a subtle 3D tilt and a mouse-following spotlight
 * on the element it's attached to. Intentionally inert on touch devices
 * (no hover/fine pointer) and for users who prefer reduced motion, so it
 * never fights with the mobile-first experience it sits alongside.
 *
 * Writes directly to the element's inline style/custom properties rather
 * than through React state — this runs on every mousemove frame, and
 * routing it through useState would re-render the whole tree for a pure
 * CSS effect. The spotlight overlay (a sibling element) reads --spot-x/
 * --spot-y/--spot-active, which inherit down from this element.
 *
 * Returns a single ref to attach to the tracked element.
 */
export function usePointerTilt({ maxTilt = 6, enabled = true } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || prefersReduced) return;

    let frame = null;

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rotateY = (px - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - py) * maxTilt * 2;
        el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        el.style.setProperty("--spot-x", `${px * 100}%`);
        el.style.setProperty("--spot-y", `${py * 100}%`);
        el.style.setProperty("--spot-active", "1");
      });
    };

    const handleLeave = () => {
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = "rotateX(0deg) rotateY(0deg)";
      el.style.setProperty("--spot-active", "0");
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
      el.style.transform = "";
      el.style.removeProperty("--spot-x");
      el.style.removeProperty("--spot-y");
      el.style.removeProperty("--spot-active");
    };
  }, [maxTilt, enabled]);

  return ref;
}
