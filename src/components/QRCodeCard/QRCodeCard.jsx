import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { FiMaximize2, FiX } from "react-icons/fi";
import GlassCard from "../GlassCard/GlassCard";
import { getCardUrl } from "../../config";
import { profile } from "../../data/profile";
import "./QRCodeCard.css";

/**
 * QRCodeCard — collapsed by default as a compact "Scan to connect" tile;
 * expands into a full QR panel on tap. Encodes this card's own URL
 * (see src/config.js) so anyone scanning lands straight on the card.
 *
 * The open panel is rendered through a portal into document.body rather
 * than inline. This card sits inside .card-frame, which picks up a CSS
 * transform on desktop (the pointer-tilt effect) — and a transformed
 * ancestor becomes the containing block for any position: fixed
 * descendant, per spec. Left inline, the "full-screen" overlay would
 * actually be sized to the card's own box instead of the viewport.
 * Portalling out to document.body avoids that entirely.
 */
export default function QRCodeCard() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const cardUrl = getCardUrl();

  const handleClose = () => {
    setOpen(false);
    triggerRef.current?.focus?.();
  };

  useEffect(() => {
    if (!open) return;

    // Hide the rest of the app from assistive tech while the dialog is
    // open — Tab-trapping alone (below) only covers keyboard users;
    // screen-reader swipe/rotor navigation doesn't go through Tab at all.
    const appRoot = document.getElementById("root");
    appRoot?.setAttribute("inert", "");

    // Prevent the page underneath from scrolling while the dialog is up.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeRef.current?.focus?.();
    const handleKey = (e) => {
      if (e.key === "Escape") {
        handleClose();
        return;
      }
      // The dialog currently has a single focusable control (the close
      // button), so a full focus trap simply keeps Tab from leaving it —
      // there's nowhere else inside the dialog for focus to go.
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus?.();
      }
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      appRoot?.removeAttribute("inert");
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      <GlassCard
        as="button"
        type="button"
        interactive
        className="qr-trigger"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        ref={triggerRef}
      >
        <span className="qr-trigger__icon">
          <FiMaximize2 />
        </span>
        <span className="qr-trigger__text">
          <span className="qr-trigger__title">Scan to connect</span>
          <span className="qr-trigger__sub">Open QR code</span>
        </span>
        <span className="qr-trigger__mini" aria-hidden="true">
          <QRCodeSVG value={cardUrl} size={40} bgColor="transparent" fgColor="#f3efe6" level="M" />
        </span>
      </GlassCard>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              className="qr-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={handleClose}
              role="dialog"
              aria-modal="true"
              aria-label="Scannable QR code for this card"
            >
              <motion.div
                className="qr-panel"
                initial={{ opacity: 0, scale: 0.85, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 12 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="qr-panel__close"
                  onClick={handleClose}
                  aria-label="Close QR code"
                  ref={closeRef}
                >
                  <FiX />
                </button>

                <div className="qr-panel__frame">
                  <div className="qr-panel__code">
                    <QRCodeSVG value={cardUrl} size={208} bgColor="#f8f5ec" fgColor="#0a0e17" level="Q" />
                  </div>
                </div>

                <p className="qr-panel__label">{profile.name}</p>
                <p className="qr-panel__hint">Scan to open this card</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
