import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import auralisLogo from "@/assets/auralis-logo.png";

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 12 + 3;
      });
    }, 80);

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 700);
    }, 2600);

    return () => { clearTimeout(timer); clearInterval(interval); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <motion.div className="relative z-10 flex flex-col items-center"
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}>
            <motion.img src={auralisLogo} alt="Auralis" className="w-16 h-16 mb-6"
              initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6, type: "spring" }} />
            <motion.h1
              className="font-display text-2xl tracking-[0.6em] uppercase text-foreground"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
              Auralis
            </motion.h1>
            <motion.p className="mt-2 font-body text-[10px] tracking-[0.4em] uppercase text-muted-foreground"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
              Weightless Beauty
            </motion.p>
          </motion.div>

          <motion.div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-32 z-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <div className="h-[1px] w-full rounded-full overflow-hidden bg-border">
              <motion.div className="h-full rounded-full bg-primary"
                animate={{ width: `${Math.min(progress, 100)}%` }} transition={{ duration: 0.15 }} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
