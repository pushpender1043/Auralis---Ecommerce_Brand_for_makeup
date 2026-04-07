import { motion } from "framer-motion";

const messages = [
  "FREE SHIPPING ON ORDERS ABOVE ₹999",
  "✦",
  "100% ORGANIC & CRUELTY-FREE",
  "✦",
  "NEW ARRIVALS — TERRA COLLECTION",
  "✦",
  "EASY RETURNS WITHIN 7 DAYS",
  "✦",
];

// Duplicate for seamless loop
const ticker = [...messages, ...messages, ...messages];

const AnnouncementBar = () => (
  <div className="w-full overflow-hidden bg-primary py-2 z-[60] relative">
    <motion.div
      className="flex whitespace-nowrap gap-6"
      animate={{ x: ["0%", "-33.33%"] }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
    >
      {ticker.map((msg, i) => (
        <span
          key={i}
          className="font-body text-[10px] md:text-xs tracking-[0.2em] uppercase text-primary-foreground font-medium shrink-0"
        >
          {msg}
        </span>
      ))}
    </motion.div>
  </div>
);

export default AnnouncementBar;
