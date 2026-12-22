"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[#171717]"
          aria-label="Welcome to Kiambu National Polytechnic"
          role="status"
        >
          <div className="flex flex-col items-center px-6 text-center">
            <motion.img
              src="https://kiambupoly.ac.ke/images/logo-wide.png"
              alt="Kiambu National Polytechnic"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="w-[min(82vw,460px)] object-contain"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.35, duration: 0.6, ease: "easeInOut" }}
              className="mt-8 h-[2px] w-28 origin-left bg-[#e31e2b]"
            />
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="mt-5 text-[9px] font-bold uppercase tracking-[.28em] text-white/55"
            >
              Skills for Self Reliance · Since 1973
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
