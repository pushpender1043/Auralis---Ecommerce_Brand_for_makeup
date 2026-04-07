import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import WishlistButton from "@/components/WishlistButton";
import { ShoppingBag, ArrowRight, Star } from "lucide-react";

import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  rating?: number;
}

export const products: Product[] = [
  { id: 1, name: "Velvet Matte Lip", category: "Lips", price: 38, image: product1, rating: 4.8 },
  { id: 2, name: "Ember Glow Blush", category: "Cheeks", price: 42, image: product2, rating: 4.9 },
  { id: 3, name: "Clay Foundation", category: "Face", price: 56, image: product3, rating: 4.7 },
  { id: 4, name: "Soft Focus Powder", category: "Face", price: 44, image: product4, rating: 4.6 },
  { id: 5, name: "Terra Eye Palette", category: "Eyes", price: 52, image: product5, rating: 4.9 },
  { id: 6, name: "Nude Lip Gloss", category: "Lips", price: 28, image: product6, rating: 4.5 },
  { id: 7, name: "Bronze Highlighter", category: "Face", price: 46, image: product7, rating: 4.8 },
  { id: 8, name: "Terracotta Liner", category: "Eyes", price: 24, image: product8, rating: 4.4 },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const ProductGrid = () => {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <section id="products" className="px-4 md:px-12 py-20 md:py-28">
      <div className="text-center mb-16">
        <motion.p className="font-body text-xs tracking-[0.4em] uppercase text-muted-foreground mb-3"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          Curated Collection
        </motion.p>
        <motion.h2 className="font-display text-4xl md:text-6xl font-light text-foreground"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
          The <span className="italic font-medium text-primary">Edit</span>
        </motion.h2>
      </div>

      <motion.div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7 max-w-6xl mx-auto"
        variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}>
        {products.map((product) => (
          <motion.div key={product.id} variants={cardVariants} className="group">
            <Link to={`/product/${product.id}`} className="block">
              <div className="relative overflow-hidden rounded-2xl bg-card border border-border/30 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_hsl(var(--primary)/0.12)] hover:border-primary/20">
                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={product.image} alt={product.name}
                    className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105" loading="lazy" />
                </div>

                {/* Hover overlays */}
                <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Wishlist */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <WishlistButton productId={product.id} size={16} />
                </div>

                {/* Category badge */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                  <span className="px-2.5 py-1 rounded-full bg-card/90 backdrop-blur-md font-body text-[9px] tracking-[0.15em] uppercase text-foreground/70 border border-border/30">
                    {product.category}
                  </span>
                </div>

                {/* Quick Add */}
                <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                  onClick={(e) => e.preventDefault()}>
                  <button onClick={(e) => { e.preventDefault(); e.stopPropagation();
                    addItem({ id: product.id, name: product.name, price: product.price, image: product.image }); }}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 font-body text-[10px] font-bold tracking-wider uppercase text-primary-foreground transition-all hover:brightness-105">
                    <ShoppingBag size={12} /> Quick Add
                  </button>
                </div>
              </div>
            </Link>

            {/* Info */}
            <div className="mt-3 px-1">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base md:text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                  {product.name}
                </h3>
                <Link to={`/product/${product.id}`}
                  className="p-1.5 rounded-full border border-border/30 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300 opacity-0 group-hover:opacity-100">
                  <ArrowRight size={12} />
                </Link>
              </div>
              <div className="flex items-center justify-between mt-1">
                <p className="font-body text-sm font-medium text-foreground">${product.price}</p>
                {product.rating && (
                  <div className="flex items-center gap-1">
                    <Star size={10} className="text-primary fill-primary" />
                    <span className="font-body text-[10px] text-muted-foreground">{product.rating}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default ProductGrid;
