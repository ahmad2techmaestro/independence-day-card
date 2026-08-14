import { motion } from "framer-motion";
import AshokaChakra from "../AshokaChakra/AshokaChakra";
import { profile } from "../../data/profile";
import "./BrandPanel.css";

/**
 * BrandPanel — the left-hand column of the wide-desktop composition.
 * Purely editorial/decorative: it gives large screens something to look
 * at besides a stretched mobile card, without inventing any claims about
 * the person. Hidden below the desktop breakpoint via CSS.
 */
export default function BrandPanel() {
  return (
    <motion.div
      className="brand-panel"
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <div className="brand-panel__chakra">
        <AshokaChakra size={360} tone="ghost" />
      </div>

      <p className="brand-panel__eyebrow">80th Independence Day · 15 August</p>
      <h2 className="brand-panel__heading">
        Har Ghar
        <br />
        Tiranga
      </h2>
      <p className="brand-panel__tagline">
        A digital handshake, presented in the colours of home —<br />
        from {profile.name}, {profile.role}.
      </p>

      <div className="brand-panel__rule">
        <span />
        <span />
        <span />
      </div>
    </motion.div>
  );
}
