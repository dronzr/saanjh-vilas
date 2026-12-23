import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { SITE_NAME } from "@/config/site";

// Shown once, on the first visit of a session, so moving between pages stays instant.
export default function PageTransitionLoader() {
  const location = useLocation();
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem("rv-intro-seen") !== "1";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem("rv-intro-seen", "1");
      } catch {
        /* private mode */
      }
    }, 900);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <AnimatePresence mode="wait">
      {visible ? (
        <motion.div
          key={location.pathname}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--gold)/0.18),transparent_55%)]" />
          <div className="relative flex flex-col items-center w-full px-4 sm:px-0">
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 180, opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="mb-7 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
            />
            <motion.h2
              initial={{ opacity: 0, y: 14, letterSpacing: "0.05em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.32em" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl font-semibold uppercase text-foreground sm:text-4xl text-center"
            >
              {SITE_NAME}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-3 text-[0.65rem] font-bold uppercase tracking-[0.4em] text-gold text-center"
            >
              Heritage Resort · Sample
            </motion.p>
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 180, opacity: 1 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              className="mt-7 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
              className="mt-6 h-[2px] w-32 origin-left bg-gold/60"
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
