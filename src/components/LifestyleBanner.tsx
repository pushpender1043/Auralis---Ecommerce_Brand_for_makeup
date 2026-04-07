import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import lifestyle1 from "@/assets/lifestyle-1.jpg";

const LifestyleBanner = () => (
  <section className="relative overflow-hidden">
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
      {/* Image Side */}
      <div className="relative overflow-hidden">
        <motion.img
          src={lifestyle1}
          alt="Auralis Collection"
          className="w-full h-full object-cover min-h-[300px]"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>

      {/* Content Side */}
      <div className="flex items-center justify-center px-8 md:px-16 py-16 md:py-0 bg-secondary/40">
        <motion.div
          className="max-w-md"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4">
            The Ritual
          </p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-foreground leading-tight mb-6">
            Earth-to-skin <br />
            <span className="italic font-medium text-primary">elegance</span>
          </h2>
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-8">
            Each Auralis product begins its journey in nature — ethically sourced clays, 
            botanical extracts, and mineral pigments transformed into formulas that honour 
            both your skin and the earth.
          </p>
          <div className="flex gap-6">
            <div className="text-center">
              <p className="font-display text-3xl font-medium text-foreground">12+</p>
              <p className="font-body text-[10px] tracking-wider uppercase text-muted-foreground mt-1">Botanicals</p>
            </div>
            <div className="w-px bg-border/40" />
            <div className="text-center">
              <p className="font-display text-3xl font-medium text-foreground">100%</p>
              <p className="font-body text-[10px] tracking-wider uppercase text-muted-foreground mt-1">Organic</p>
            </div>
            <div className="w-px bg-border/40" />
            <div className="text-center">
              <p className="font-display text-3xl font-medium text-foreground">0</p>
              <p className="font-body text-[10px] tracking-wider uppercase text-muted-foreground mt-1">Toxins</p>
            </div>
          </div>
          <Link
            to="/shop"
            className="inline-block mt-10 rounded-full bg-primary px-8 py-3.5 font-body text-xs font-semibold tracking-wider uppercase text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_-4px_hsl(var(--primary)/0.4)]"
          >
            Shop the Collection
          </Link>
        </motion.div>
      </div>
    </div>
  </section>
);

export default LifestyleBanner;
