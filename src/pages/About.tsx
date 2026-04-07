import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import aboutBanner from "@/assets/about-banner.jpg";
import { Leaf, Heart, Sparkles, Recycle } from "lucide-react";

const values = [
  { icon: Leaf, title: "Earth-Sourced", desc: "Every pigment drawn from volcanic clays, botanical extracts, and mineral-rich ochres." },
  { icon: Heart, title: "Cruelty Free", desc: "Never tested on animals. Certified by Leaping Bunny and PETA." },
  { icon: Sparkles, title: "Weightless Formula", desc: "Micro-milled particles that blend into skin like a second layer — never heavy, never cakey." },
  { icon: Recycle, title: "Sustainable", desc: "Refillable compacts, FSC-certified packaging, carbon-neutral shipping." },
];

const About = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <CartDrawer />

    <main className="pt-28 md:pt-32 pb-28 md:pb-16">
      <section className="px-6 md:px-12 max-w-4xl mx-auto text-center mb-20">
        <motion.p className="font-body text-xs tracking-[0.5em] uppercase text-muted-foreground mb-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          Our Story
        </motion.p>
        <motion.h1 className="font-display text-4xl md:text-6xl font-light text-foreground leading-tight"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          Beauty born from <span className="italic font-medium text-primary">the earth</span>
        </motion.h1>
        <motion.p className="mt-6 font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          Auralis was founded on a simple belief: makeup should feel like nothing at all.
          We source the finest volcanic clays and botanical pigments to create formulas
          that are as kind to the planet as they are to your skin.
        </motion.p>
      </section>

      <motion.section className="relative h-64 md:h-96 overflow-hidden rounded-3xl mx-6 md:mx-12"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <img src={aboutBanner} alt="Auralis products" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/10 rounded-3xl" />
      </motion.section>

      <section className="px-6 md:px-12 py-20 md:py-28 max-w-5xl mx-auto">
        <motion.h2 className="font-display text-3xl md:text-4xl font-light text-foreground text-center mb-14"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          What we <span className="italic font-medium text-primary">stand for</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {values.map((v, i) => (
            <motion.div key={v.title}
              className="rounded-2xl bg-card border border-border/40 p-8 hover-lift transition-all"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="w-10 h-10 rounded-full bg-primary/8 flex items-center justify-center mb-4">
                <v.icon size={18} className="text-primary" />
              </div>
              <h3 className="font-display text-xl text-foreground mb-2">{v.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 text-center max-w-3xl mx-auto">
        <motion.blockquote className="font-display text-2xl md:text-3xl italic text-foreground/80 leading-relaxed"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          "We don't cover skin — we celebrate it."
        </motion.blockquote>
        <motion.p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mt-6"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          — The Auralis Team
        </motion.p>
      </section>
    </main>
    <Footer />
  </div>
);

export default About;
