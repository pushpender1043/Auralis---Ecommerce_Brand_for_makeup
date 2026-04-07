import { motion } from "framer-motion";

const VideoSection = () => (
  <section className="relative overflow-hidden bg-foreground">
    <div className="relative w-full aspect-video max-h-[600px]">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover opacity-70"
        poster=""
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-a-woman-doing-her-makeup-4809/1080p.mp4"
          type="video/mp4"
        />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-xs tracking-[0.4em] uppercase text-white/60 mb-4">
            Behind the Brand
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-light text-white leading-tight">
            Beauty in <span className="italic font-medium" style={{ color: 'hsl(1, 25%, 72%)' }}>motion</span>
          </h2>
          <p className="mt-4 font-body text-sm text-white/50 max-w-md mx-auto leading-relaxed">
            From earth-sourced ingredients to your skin — every product is crafted with intention.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);

export default VideoSection;
