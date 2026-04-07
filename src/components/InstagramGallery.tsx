import { motion } from "framer-motion";
import { Instagram, Heart } from "lucide-react";

import ugc1 from "@/assets/ugc-1.jpg";
import ugc2 from "@/assets/ugc-2.jpg";
import ugc3 from "@/assets/ugc-3.jpg";
import ugc4 from "@/assets/ugc-4.jpg";
import ugc5 from "@/assets/ugc-5.jpg";
import ugc6 from "@/assets/ugc-6.jpg";

const posts = [
  { img: ugc1, likes: 2847, username: "@rosepetal_glow" },
  { img: ugc2, likes: 4213, username: "@skincarejunkie" },
  { img: ugc3, likes: 1956, username: "@earthbeautyco" },
  { img: ugc4, likes: 3671, username: "@terracotta.hue" },
  { img: ugc5, likes: 5102, username: "@dewydreams" },
  { img: ugc6, likes: 2389, username: "@glasskin.daily" },
];

const InstagramGallery = () => (
  <section className="py-20 md:py-28 bg-secondary/30">
    <div className="text-center mb-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center justify-center gap-2.5 mb-3"
      >
        <Instagram size={18} className="text-primary" />
        <p className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground">
          Join the Community
        </p>
      </motion.div>
      <motion.h2
        className="font-display text-4xl md:text-5xl font-light text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        <span className="text-primary italic font-medium">#</span>AuralisBeauty
      </motion.h2>
      <motion.p
        className="mt-3 font-body text-sm text-muted-foreground"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        Share your look and get featured
      </motion.p>
    </div>

    {/* Grid */}
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-1 md:gap-1.5">
      {posts.map((post, i) => (
        <motion.div
          key={i}
          className="relative group aspect-square overflow-hidden cursor-pointer"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
        >
          <img
            src={post.img}
            alt={`${post.username} post`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-foreground/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-1.5">
              <Heart size={16} className="text-white fill-white" />
              <span className="font-body text-sm font-semibold text-white">
                {post.likes.toLocaleString()}
              </span>
            </div>
            <span className="font-body text-[10px] text-white/70 tracking-wider">
              {post.username}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default InstagramGallery;
