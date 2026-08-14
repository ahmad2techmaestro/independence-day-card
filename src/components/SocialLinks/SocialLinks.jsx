import { motion } from "framer-motion";
import { FaLinkedinIn, FaGithub, FaInstagram, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import GlassCard from "../GlassCard/GlassCard";
import { socialLinks } from "../../data/profile";
import "./SocialLinks.css";

const ICONS = {
  linkedin: FaLinkedinIn,
  github: FaGithub,
  instagram: FaInstagram,
  x: FaXTwitter,
  whatsapp: FaWhatsapp,
};

export default function SocialLinks() {
  return (
    <div className="social-links">
      {socialLinks.map((link, i) => {
        const Icon = ICONS[link.id];
        return (
          <motion.div
            key={link.id}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard
              as="a"
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              interactive
              className={`social-tile social-tile--${link.id}`}
              aria-label={link.label}
            >
              <Icon aria-hidden="true" />
            </GlassCard>
          </motion.div>
        );
      })}
    </div>
  );
}
