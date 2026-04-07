import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ShoppingBag, ArrowRight, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import { products } from "@/components/ProductGrid";
import { useCartStore } from "@/store/cartStore";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import WishlistButton from "@/components/WishlistButton";

const categories = ["All", "Lips", "Eyes", "Face", "Cheeks"];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const addItem = useCartStore((s) => s.addItem);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />

      <main className="pt-28 md:pt-32 pb-28 md:pb-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto mb-12">
          <motion.h1 className="font-display text-4xl md:text-6xl font-light text-foreground text-center"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            The <span className="italic font-medium text-primary">Collection</span>
          </motion.h1>
          <motion.p className="font-body text-sm text-muted-foreground text-center mt-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            Explore our curated range of weightless beauty essentials
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div className="flex items-center gap-2 flex-wrap justify-center"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full font-body text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat ? "bg-primary text-primary-foreground shadow-md" : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}>
                {cat}
              </button>
            ))}
          </motion.div>

          <motion.div className="relative w-full md:w-72" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..."
              className="w-full pl-11 pr-10 py-2.5 rounded-full border border-border bg-card font-body text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/10 transition-colors" />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X size={14} />
              </button>
            )}
          </motion.div>
        </div>

        <div className="max-w-6xl mx-auto">
          {filtered.length === 0 ? (
            <motion.p className="text-center font-body text-muted-foreground py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              No products found. Try a different search or category.
            </motion.p>
          ) : (
            <motion.div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7" layout>
              <AnimatePresence mode="popLayout">
                {filtered.map((product) => (
                  <motion.div key={product.id} variants={cardVariants} initial="hidden" animate="show" exit="exit" layout className="group">
                    <Link to={`/product/${product.id}`}>
                      <div className="relative overflow-hidden rounded-2xl bg-card border border-border/30 transition-all duration-500 hover:border-primary/20 hover:shadow-[0_12px_40px_hsl(var(--primary)/0.08)]">
                        <div className="aspect-[3/4] overflow-hidden">
                          <img src={product.image} alt={product.name}
                            className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105" loading="lazy" />
                        </div>
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <WishlistButton productId={product.id} size={16} />
                        </div>
                        <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <span className="px-2.5 py-1 rounded-full bg-card/90 backdrop-blur-sm font-body text-[9px] tracking-[0.15em] uppercase text-foreground/70 border border-border/30">
                            {product.category}
                          </span>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
                          onClick={(e) => e.preventDefault()}>
                          <button onClick={(e) => { e.preventDefault(); e.stopPropagation();
                            addItem({ id: product.id, name: product.name, price: product.price, image: product.image }); }}
                            className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 font-body text-[10px] font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:brightness-105">
                            <ShoppingBag size={12} /> Quick Add
                          </button>
                        </div>
                      </div>
                    </Link>
                    <div className="mt-3 px-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-base md:text-lg text-foreground group-hover:text-primary transition-colors duration-300">{product.name}</h3>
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
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
