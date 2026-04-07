import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import ProductGrid from "@/components/ProductGrid";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import LifestyleBanner from "@/components/LifestyleBanner";
import VideoSection from "@/components/VideoSection";
import InstagramGallery from "@/components/InstagramGallery";
import AnnouncementBar from "@/components/AnnouncementBar";
import { Link } from "react-router-dom";
import { Star, Shield, Leaf, Truck } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import auralisLogo from "@/assets/auralis-logo.png";

const trustBadges = [
  { icon: Leaf, label: "100% Organic" },
  { icon: Shield, label: "Cruelty Free" },
  { icon: Star, label: "Premium Quality" },
  { icon: Truck, label: "Free Shipping" },
];

const Index = () => {
  const [loading, setLoading] = useState(true);
  const handlePreloaderComplete = useCallback(() => setLoading(false), []);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />

      <AnimatePresence>
        {!loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <AnnouncementBar />
            <Navbar />
            <CartDrawer />

            <main>
              {/* Hero */}
              <section className="relative w-full min-h-screen flex items-center overflow-hidden">
                <img src={heroBanner} alt="Auralis Beauty" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />

                <div className="relative z-10 px-6 md:px-16 max-w-2xl">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                  >
                    <p className="font-body text-xs md:text-sm tracking-[0.4em] uppercase text-white/70 mb-4">
                      Auralis Presents
                    </p>
                    <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white leading-[0.95]">
                      Weightless
                      <br />
                      <span className="italic font-medium" style={{ color: 'hsl(1, 25%, 72%)' }}>Beauty</span>
                    </h1>
                    <p className="mt-6 font-body text-sm text-white/60 tracking-[0.2em] uppercase">
                      Organic · Cruelty Free · Vegan
                    </p>

                    <div className="mt-10 flex gap-4">
                      <Link to="/shop"
                        className="inline-block rounded-full bg-primary px-8 py-3.5 font-body text-xs font-semibold tracking-wider uppercase text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_-4px_hsl(var(--primary)/0.4)]">
                        Shop Now
                      </Link>
                      <a href="#products"
                        className="inline-block rounded-full border border-white/30 px-8 py-3.5 font-body text-xs font-semibold tracking-wider uppercase text-white/80 transition-all duration-300 hover:bg-white/10">
                        Explore
                      </a>
                    </div>
                  </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
                  <motion.div className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center p-1"
                    animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ repeat: Infinity, duration: 2 }}>
                    <motion.div className="w-1 h-2 rounded-full bg-white/60"
                      animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} />
                  </motion.div>
                </motion.div>
              </section>

              {/* Trust Badges */}
              <section className="py-16 border-b border-border">
                <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                  {trustBadges.map((badge, i) => (
                    <motion.div key={badge.label} className="flex flex-col items-center text-center gap-3"
                      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                      <div className="w-12 h-12 rounded-full bg-primary/8 flex items-center justify-center">
                        <badge.icon size={20} className="text-primary" />
                      </div>
                      <span className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground font-medium">{badge.label}</span>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Marquee */}
              <section className="py-6 overflow-hidden border-b border-border">
                <motion.div
                  className="flex whitespace-nowrap gap-12"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  {[...Array(2)].map((_, loop) => (
                    <div key={loop} className="flex gap-12 shrink-0">
                      {["WEIGHTLESS FORMULAS", "EARTH-SOURCED BOTANICALS", "REFILLABLE PACKAGING", "DERMATOLOGIST TESTED", "ZERO TOXINS", "VEGAN & ORGANIC"].map((t) => (
                        <span key={`${loop}-${t}`} className="font-display text-2xl md:text-4xl font-light italic text-foreground/10 tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>
                  ))}
                </motion.div>
              </section>

              <ProductGrid />
              <LifestyleBanner />
              <VideoSection />
              <Testimonials />
              <InstagramGallery />

              {/* CTA Section */}
              <section className="py-24 md:py-32 text-center px-6 bg-card">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.7 }} className="max-w-xl mx-auto">
                  <img src={auralisLogo} alt="Auralis" className="w-16 h-16 mx-auto mb-6 animate-float" />
                  <h2 className="font-display text-4xl md:text-5xl font-light text-foreground leading-tight">
                    Beauty that <span className="italic font-medium text-primary">floats</span>
                  </h2>
                  <p className="mt-4 font-body text-sm text-muted-foreground leading-relaxed">
                    Our formulas are so light you'll forget you're wearing them.
                    Made with earth-sourced clays and botanical extracts.
                  </p>
                  <Link to="/shop"
                    className="inline-block mt-8 rounded-full bg-primary px-10 py-3.5 font-body text-xs font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-105 hover:shadow-[0_8px_30px_-4px_hsl(var(--primary)/0.4)]">
                    Discover More
                  </Link>
                </motion.div>
              </section>

              <Footer />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Index;
