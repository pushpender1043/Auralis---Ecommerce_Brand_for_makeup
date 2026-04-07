import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Home, ShoppingBag, ShoppingCart, User, Heart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import auralisLogo from "@/assets/auralis-logo.png";

const desktopLinks = [
  { label: "Home", path: "/" },
  { label: "Shop", path: "/shop" },
  { label: "About", path: "/about" },
];

const mobileLinks = [
  { label: "Home", path: "/", icon: Home },
  { label: "Shop", path: "/shop", icon: ShoppingBag },
  { label: "Cart", path: "#cart", icon: ShoppingCart },
  { label: "Wishlist", path: "/wishlist", icon: Heart },
  { label: "Account", path: "/profile", icon: User },
];

const Navbar = () => {
  const location = useLocation();
  const cartCount = useCartStore((s) => s.count());
  const toggleCart = useCartStore((s) => s.toggle);
  const wishlistCount = useWishlistStore((s) => s.ids).length;
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const lastY = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const diff = y - lastY.current;
    lastY.current = y;
    setScrolled(y > 40);
    if (y < 80) { setHidden(false); return; }
    if (diff > 8) setHidden(true);
    else if (diff < -5) setHidden(false);
  });

  return (
    <>
      {/* Desktop */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 hidden md:block transition-all duration-500"
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ paddingTop: scrolled ? "0.5rem" : "1rem", paddingBottom: scrolled ? "0" : "0" }}
      >
        <div
          className={`mx-4 lg:mx-8 rounded-2xl px-6 lg:px-8 transition-all duration-500 ${
            scrolled
              ? "py-2.5 bg-card/95 backdrop-blur-xl border border-border/50 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08)]"
              : "py-3.5 bg-card/70 backdrop-blur-lg border border-border/30 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.04)]"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <motion.img
                src={auralisLogo}
                alt="Auralis"
                className="w-8 h-8 transition-transform duration-300 group-hover:scale-110"
                whileHover={{ rotate: 10 }}
              />
              <span className="font-display text-xl font-medium tracking-[0.15em] text-foreground">
                AURALIS
              </span>
            </Link>

            {/* Center Nav */}
            <nav className="flex items-center gap-0.5 bg-secondary/50 rounded-full p-1">
              {desktopLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="relative px-5 py-2 rounded-full font-body text-xs font-medium tracking-[0.12em] uppercase transition-all duration-300"
                  >
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-primary"
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className={`relative z-10 ${isActive ? "text-primary-foreground" : "text-foreground/60 hover:text-foreground"}`}>
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-0.5">
              <Link
                to="/wishlist"
                className="relative p-2.5 rounded-full text-foreground/50 hover:text-primary hover:bg-primary/5 transition-all duration-300"
              >
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 flex items-center justify-center rounded-full bg-primary text-primary-foreground text-[9px] font-body font-bold"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </Link>
              <button
                onClick={toggleCart}
                className="relative p-2.5 rounded-full text-foreground/50 hover:text-primary hover:bg-primary/5 transition-all duration-300"
              >
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 flex items-center justify-center rounded-full bg-primary text-primary-foreground text-[9px] font-body font-bold"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
              <Link
                to="/profile"
                className="p-2.5 rounded-full text-foreground/50 hover:text-primary hover:bg-primary/5 transition-all duration-300"
              >
                <User size={18} />
              </Link>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Bottom Nav */}
      <motion.nav
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
        animate={{ y: hidden ? 100 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <div className="mx-3 mb-3 rounded-2xl bg-card/95 backdrop-blur-xl border border-border/30 shadow-[0_-8px_32px_-8px_rgba(0,0,0,0.06)]">
          <div className="flex items-center justify-around py-2">
            {mobileLinks.map((link) => {
              const Icon = link.icon;
              const isCart = link.path === "#cart";
              const isWishlist = link.path === "/wishlist";
              const isActive = !isCart && location.pathname === link.path;
              const badgeCount = isCart ? cartCount : isWishlist ? wishlistCount : 0;

              return isCart ? (
                <button
                  key="cart"
                  onClick={toggleCart}
                  className="relative flex flex-col items-center gap-0.5 px-3 py-1.5"
                >
                  <div className="relative p-2.5 rounded-full bg-primary shadow-[0_4px_16px_-2px_hsl(var(--primary)/0.35)]">
                    <Icon size={18} className="text-primary-foreground" />
                    {badgeCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center rounded-full bg-foreground text-background text-[8px] font-body font-bold">
                        {badgeCount}
                      </span>
                    )}
                  </div>
                </button>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative flex flex-col items-center gap-0.5 px-3 py-1.5"
                >
                  <div className="relative">
                    <Icon
                      size={20}
                      className={`transition-all duration-300 ${
                        isActive ? "text-primary scale-110" : "text-foreground/35"
                      }`}
                    />
                    {badgeCount > 0 && (
                      <span className="absolute -top-1.5 -right-2 w-3.5 h-3.5 flex items-center justify-center rounded-full bg-primary text-primary-foreground text-[7px] font-body font-bold">
                        {badgeCount}
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[9px] font-body font-medium tracking-wider uppercase transition-colors duration-300 ${
                      isActive ? "text-primary" : "text-foreground/35"
                    }`}
                  >
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.div
                      className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-primary"
                      layoutId="mobile-dot"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
