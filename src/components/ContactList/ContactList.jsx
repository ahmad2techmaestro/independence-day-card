import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiCopy,
  FiCheck,
  FiArrowUpRight,
} from "react-icons/fi";
import GlassCard from "../GlassCard/GlassCard";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import { profile } from "../../data/profile";
import "./ContactList.css";

/**
 * ContactRow renders two independent, non-nested interactive controls
 * inside one visual glass surface: an <a> that opens the mail/phone app
 * (the primary, large tap target) and a sibling <button> that copies the
 * value. Keeping them as siblings — rather than a button inside an anchor —
 * keeps the markup valid and predictable for assistive tech.
 */
function ContactRow({
  icon,
  label,
  field,
  value,
  href,
  copyValue,
  onCopied,
  delay = 0,
}) {
  const { copied, copy } = useCopyToClipboard();

  const handleCopy = async () => {
    const ok = await copy(copyValue);
    if (ok) onCopied?.(`${field} copied`, "success");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <GlassCard as="div" interactive className="contact-row">
        <a
          href={href}
          className="contact-row__link"
          aria-label={`${label}: ${value}`}
        >
          <span className="contact-row__icon">{icon}</span>

          <span className="contact-row__text">
            <span className="contact-row__label">{label}</span>
            <span className="contact-row__value">{value}</span>
          </span>

          <span className="contact-row__open" aria-hidden="true">
            <FiArrowUpRight />
          </span>
        </a>

        <button
          type="button"
          className="contact-row__btn"
          onClick={handleCopy}
          aria-label={`Copy ${field.toLowerCase()}`}
        >
          {copied ? <FiCheck /> : <FiCopy />}
        </button>
      </GlassCard>
    </motion.div>
  );
}

export default function ContactList({ onCopied }) {
  return (
    <div className="contact-list">
      <ContactRow
        icon={<FiMail />}
        label="Email Me"
        field="Email"
        value={profile.email}
        href={`mailto:${profile.email}`}
        copyValue={profile.email}
        onCopied={onCopied}
        delay={0}
      />

      <ContactRow
        icon={<FiPhone />}
        label="Call Me"
        field="Phone number"
        value={profile.phone}
        href={`tel:${profile.phoneHref}`}
        copyValue={profile.phone}
        onCopied={onCopied}
        delay={0.08}
      />
    </div>
  );
}