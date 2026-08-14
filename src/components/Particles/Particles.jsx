import { useEffect, useRef } from "react";
import "./Particles.css";

const COLORS = ["#ff9a3d", "#f3efe6", "#1c9e5c", "#d9b872"];

/**
 * Particles — a handful of slow-drifting embers in flag colours,
 * rendered on a single canvas for performance. Density scales down
 * on small screens and the effect is skipped entirely for users who
 * prefer reduced motion.
 */
export default function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf;
    let particles = [];
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isSmall = window.innerWidth < 480;
    const COUNT = isSmall ? 16 : 26;

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticle() {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.8,
        speed: 0.08 + Math.random() * 0.22,
        drift: (Math.random() - 0.5) * 0.15,
        alpha: 0.15 + Math.random() * 0.35,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        twinkle: Math.random() * Math.PI * 2,
      };
    }

    function init() {
      resize();
      particles = Array.from({ length: COUNT }, createParticle);
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y -= p.speed;
        p.x += p.drift;
        p.twinkle += 0.02;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        const flicker = 0.6 + Math.sin(p.twinkle) * 0.4;
        ctx.beginPath();
        ctx.globalAlpha = p.alpha * flicker;
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }

    init();
    tick();

    const handleResize = () => {
      const prevWidth = width;
      const prevHeight = height;
      resize();
      // Remap existing particles into the new bounds instead of letting
      // them sit off-canvas after a viewport/orientation change.
      if (prevWidth && prevHeight) {
        const scaleX = width / prevWidth;
        const scaleY = height / prevHeight;
        for (const p of particles) {
          p.x = Math.min(p.x * scaleX, width);
          p.y = Math.min(p.y * scaleY, height);
        }
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles-canvas" aria-hidden="true" />;
}
