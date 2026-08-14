import { forwardRef } from "react";
import { motion } from "framer-motion";
import "./GlassCard.css";

/**
 * GlassCard — the reusable frosted-glass surface used throughout the
 * card (contact rows, social tiles, QR panel). `as` lets callers render
 * it as a button/anchor for interactive tiles while keeping the same look.
 * Forwards its ref to the underlying element so callers can manage focus.
 */
const GlassCard = forwardRef(function GlassCard(
  { children, as = "div", className = "", interactive = false, ...rest },
  ref
) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      ref={ref}
      className={`glass-card ${interactive ? "glass-card--interactive" : ""} ${className}`}
      whileHover={interactive ? { y: -3, scale: 1.015 } : undefined}
      whileTap={interactive ? { scale: 0.97 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      {...rest}
    >
      <span className="glass-card__sheen" aria-hidden="true" />
      {children}
    </Component>
  );
});

export default GlassCard;
