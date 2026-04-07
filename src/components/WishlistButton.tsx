import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlistStore";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback } from "react";

interface WishlistButtonProps {
  productId: number;
  size?: number;
  className?: string;
}

const WishlistButton = ({ productId, size = 18, className = "" }: WishlistButtonProps) => {
  const toggle = useWishlistStore((s) => s.toggle);
  const ids = useWishlistStore((s) => s.ids);
  const liked = ids.includes(productId);
  const [burst, setBurst] = useState(false);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!liked) setBurst(true);
    toggle(productId);
    setTimeout(() => setBurst(false), 700);
  }, [liked, productId, toggle]);

  const ringVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: [0, 2.2, 2.5], opacity: [0.6, 0.3, 0], transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.8 }}
      className={`relative p-2.5 rounded-full transition-all duration-300 ${
        liked
          ? "bg-red-500/15 text-red-500"
          : "bg-background/70 backdrop-blur-md text-foreground/40 hover:text-red-400 hover:bg-red-500/10"
      } ${className}`}
      aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
    >
      {/* Expanding ring */}
      <AnimatePresence>
        {burst && (
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-red-400/50"
            variants={ringVariants}
            initial="initial"
            animate="animate"
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* Burst dots */}
      <AnimatePresence>
        {burst && (
          <>
            {[...Array(8)].map((_, i) => {
              const angle = (i * 45 * Math.PI) / 180;
              const colors = ["bg-red-400", "bg-pink-400", "bg-rose-300", "bg-red-300"];
              return (
                <motion.span
                  key={i}
                  className={`absolute w-1.5 h-1.5 rounded-full ${colors[i % colors.length]}`}
                  style={{ top: "50%", left: "50%" }}
                  initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                  animate={{
                    scale: [0, 1.2, 0],
                    x: Math.cos(angle) * 22,
                    y: Math.sin(angle) * 22,
                    opacity: [1, 1, 0],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.02 }}
                />
              );
            })}
          </>
        )}
      </AnimatePresence>

      {/* Heart icon */}
      <motion.div
        animate={
          liked
            ? { scale: [1, 1.4, 0.9, 1.1, 1], rotate: [0, -12, 8, -4, 0] }
            : { scale: 1, rotate: 0 }
        }
        transition={{ duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] }}
      >
        <Heart
          size={size}
          fill={liked ? "currentColor" : "none"}
          strokeWidth={liked ? 0 : 1.5}
          className="drop-shadow-sm"
        />
      </motion.div>
    </motion.button>
  );
};

export default WishlistButton;
