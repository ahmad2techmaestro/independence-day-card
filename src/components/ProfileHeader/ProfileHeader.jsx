import { motion } from "framer-motion";
import AshokaChakra from "../AshokaChakra/AshokaChakra";
import AnimatedFlag from "../AnimatedFlag/AnimatedFlag";
import { profile } from "../../data/profile";
import "./ProfileHeader.css";

export default function ProfileHeader() {
  return (
    <header className="profile-header">
      <motion.div
        className="profile-photo-stage"
        initial={{ opacity: 0, scale: 0.85, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <span
          className="profile-photo-stage__ambient"
          aria-hidden="true"
        />

        <div className="profile-photo-stage__halo">
          <AshokaChakra size={214} tone="gold" />
        </div>

        <motion.div
          className="profile-photo-ring"
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(217,184,114,0), 0 0 32px -6px rgba(255,154,61,0)",
              "0 0 0 9px rgba(217,184,114,0.10), 0 0 32px -6px rgba(255,154,61,0.35)",
              "0 0 0 0 rgba(217,184,114,0), 0 0 32px -6px rgba(255,154,61,0)",
            ],
          }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src={profile.photo}
            alt={profile.name}
            className="profile-photo"
            width="180"
            height="180"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </motion.div>

        <motion.div
          className="profile-photo-stage__flag"
          initial={{
            opacity: 0,
            scale: 0.6,
            rotate: -18,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: -8,
          }}
          transition={{
            duration: 0.5,
            delay: 0.45,
            ease: [0.34, 1.56, 0.64, 1],
          }}
        >
          <AnimatedFlag />
        </motion.div>
      </motion.div>

      <motion.div
        className="profile-identity"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.6,
          delay: 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="profile-greeting">
          <span className="profile-greeting__line" />
          <span className="profile-greeting__text">
            Happy Independence Day
          </span>
          <span className="profile-greeting__line" />
        </div>

        <p className="profile-eyebrow">
          80th Independence Day · 15 August
        </p>

        <h1
          className="profile-name"
          data-name={profile.name}
        >
          {profile.name}
        </h1>

        <p className="profile-title">
          Software Engineer
        </p>

        <div className="profile-role-row">
          <span className="profile-role-title">
            {profile.role}
          </span>

          <span className="profile-stack-chip">
            {profile.stack}
          </span>
        </div>
      </motion.div>
    </header>
  );
}