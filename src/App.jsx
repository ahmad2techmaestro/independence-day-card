import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import Background from "./components/Background/Background";
import BrandPanel from "./components/BrandPanel/BrandPanel";
import ProfileHeader from "./components/ProfileHeader/ProfileHeader";
import ContactList from "./components/ContactList/ContactList";
import SocialLinks from "./components/SocialLinks/SocialLinks";
import QRCodeCard from "./components/QRCodeCard/QRCodeCard";
import ActionBar from "./components/ActionBar/ActionBar";
import Toast from "./components/Toast/Toast";
import { usePointerTilt } from "./hooks/usePointerTilt";
import "./App.css";

export default function App() {
  const [toast, setToast] = useState({ id: 0, message: "", tone: "success" });
  const tiltRef = usePointerTilt({ maxTilt: 5 });

  const showToast = useCallback((message, tone = "success") => {
    setToast((t) => ({ id: t.id + 1, message, tone }));
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast((t) => ({ ...t, message: "" })), 2200);
  }, []);

  return (
    <div className="app-shell">
      <Background />

      <div className="composition">
        <BrandPanel />

        <main className="card-stage">
          <motion.div
            className="card-entrance"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div ref={tiltRef} className="card-frame">
              <span className="card-frame__spotlight" aria-hidden="true" />

              <ProfileHeader />

              <div className="card-section card-section--divider">
                <span className="divider-line" />
                <span className="divider-label">Get in touch</span>
                <span className="divider-line" />
              </div>

              <section className="card-section" aria-label="Contact details">
                <ContactList onCopied={showToast} />
              </section>

              <section className="card-section" aria-label="Social profiles">
                <p className="section-label">Find me online</p>
                <SocialLinks />
              </section>

              <section className="card-section card-section--last" aria-label="Scannable QR code">
                <QRCodeCard />
              </section>

              <footer className="card-footer">
                <span className="card-footer__tricolor" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                Jai Hind
              </footer>
            </div>
          </motion.div>
        </main>
      </div>

      <ActionBar onFeedback={showToast} />
      <Toast id={toast.id} message={toast.message} tone={toast.tone} />
    </div>
  );
}
