import { AnimatePresence, motion } from "framer-motion";
import "./Toast.css";

/**
 * Toast — small transient confirmation pill, e.g. "Link copied".
 * Controlled entirely by the `message` prop: render null/empty to hide.
 */
export default function Toast({ id, message, tone = "success" }) {
  return (
    <div className="toast-region" role="status" aria-live="polite">
      <AnimatePresence>
        {message ? (
          <motion.div
            key={id}
            className="toast-pill"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
          >
            <span className={`toast-dot toast-dot--${tone}`} />
            {message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
