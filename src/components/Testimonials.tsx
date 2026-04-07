import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import customer1 from "@/assets/customer-1.jpg";
import customer2 from "@/assets/customer-2.jpg";
import customer3 from "@/assets/customer-3.jpg";

const testimonials = [
  {
    name: "Ananya Sharma",
    role: "Verified Buyer",
    image: customer1,
    rating: 5,
    text: "The Clay Foundation is absolutely divine. It melts into my skin like it was made for me — weightless, breathable, and lasts all day.",
    product: "Clay Foundation",
  },
  {
    name: "Elena Rossi",
    role: "Beauty Blogger",
    image: customer2,
    rating: 5,
    text: "I've tried every high-end brand out there. Auralis is different — the ingredients are pure, the textures are unreal, and the packaging is stunning.",
    product: "Terra Eye Palette",
  },
  {
    name: "Sofia Chen",
    role: "Verified Buyer",
    image: customer3,
    rating: 5,
    text: "The Velvet Matte Lip is my everyday essential. The color payoff is incredible and it doesn't dry out my lips. Truly weightless beauty.",
    product: "Velvet Matte Lip",
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 300 : -300,
    opacity: 0,
    scale: 0.92,
    rotateY: dir > 0 ? 15 : -15,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    rotateY: 0,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -300 : 300,
    opacity: 0,
    scale: 0.92,
    rotateY: dir > 0 ? -15 : 15,
  }),
};

const Testimonials = () => {
  const [[current, direction], setCurrent] = useState([0, 0]);

  const paginate = useCallback((dir: number) => {
    setCurrent(([prev]) => [
      (prev + dir + testimonials.length) % testimonials.length,
      dir,
    ]);
  }, []);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => paginate(1), 5000);
    return () => clearInterval(timer);
  }, [paginate]);

  const t = testimonials[current];

  return (
    <section className="py-20 md:py-28 px-6 bg-secondary/30 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <motion.p
            className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            What They Say
          </motion.p>
          <motion.h2
            className="font-display text-4xl md:text-5xl font-light text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Loved by <span className="italic font-medium text-primary">thousands</span>
          </motion.h2>
        </div>

        {/* Slider */}
        <div className="relative" style={{ perspective: 1200 }}>
          <div className="min-h-[320px] md:min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.4 },
                  rotateY: { duration: 0.5 },
                }}
                className="w-full max-w-2xl mx-auto"
              >
                <div className="relative bg-card rounded-3xl border border-border/20 p-8 md:p-12 shadow-lg">
                  <Quote size={40} className="text-primary/10 absolute top-6 left-8" />

                  {/* Stars */}
                  <div className="flex gap-0.5 mb-6 justify-center">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 + j * 0.08 }}
                      >
                        <Star size={16} className="text-primary fill-primary" />
                      </motion.div>
                    ))}
                  </div>

                  <motion.p
                    className="font-display text-lg md:text-xl text-foreground/85 leading-relaxed text-center italic mb-8"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    "{t.text}"
                  </motion.p>

                  <motion.div
                    className="flex items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                  >
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-primary/20 shadow-md"
                    />
                    <div className="text-left">
                      <p className="font-body text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="font-body text-[11px] tracking-wider uppercase text-muted-foreground">
                        {t.role} · {t.product}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav arrows */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-0 md:-left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border border-border/20 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all shadow-sm"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-0 md:-right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border border-border/20 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all shadow-sm"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent([i, i > current ? 1 : -1])}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/20 hover:bg-muted-foreground/40"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
