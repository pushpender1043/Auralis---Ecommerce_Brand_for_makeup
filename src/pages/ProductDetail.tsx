import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import { products } from "@/components/ProductGrid";
import { useCartStore } from "@/store/cartStore";
import WishlistButton from "@/components/WishlistButton";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);
  const [qty, setQty] = useState(1);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl text-foreground mb-4">Product not found</h1>
          <Link to="/shop" className="font-body text-sm text-primary hover:underline">Back to shop</Link>
        </div>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addItem({ id: product.id, name: product.name, price: product.price, image: product.image });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />

      <main className="pt-24 md:pt-32 pb-28 md:pb-0">
        <div className="max-w-6xl mx-auto px-6 mb-8">
          <button onClick={() => navigate(-1)}
            className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back
          </button>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <motion.div className="aspect-[3/4] rounded-2xl overflow-hidden bg-card border border-border/30"
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </motion.div>

          <motion.div className="flex flex-col justify-center"
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            <p className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground">{product.category}</p>
            <h1 className="font-display text-3xl md:text-5xl font-light text-foreground mt-2">{product.name}</h1>
            <div className="flex items-center gap-4 mt-4">
              <p className="font-display text-2xl text-primary">${product.price}</p>
              {product.rating && (
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/5">
                  <Star size={12} className="text-primary fill-primary" />
                  <span className="font-body text-xs text-foreground">{product.rating}</span>
                </div>
              )}
              <WishlistButton productId={product.id} size={20} />
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mt-6 max-w-md">
              A luxuriously lightweight formula crafted from earth-sourced clays and botanical
              pigments. Micro-milled for a flawless, second-skin finish that lasts all day.
            </p>

            <div className="flex items-center gap-6 mt-10">
              <div className="flex items-center gap-3 rounded-full border border-border px-4 py-2">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="text-muted-foreground hover:text-foreground transition-colors">
                  <Minus size={16} />
                </button>
                <span className="font-body text-sm w-6 text-center text-foreground">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              <button onClick={handleAdd}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-body text-xs font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/20">
                <ShoppingBag size={16} /> Add to Cart
              </button>
            </div>

            <div className="mt-12 space-y-4 border-t border-border pt-8">
              {[
                { label: "Ingredients", text: "Volcanic clay, jojoba oil, vitamin E, iron oxides, mica, shea butter." },
                { label: "How to use", text: "Apply with fingertips or brush. Build coverage as desired. Blend outward." },
              ].map((d) => (
                <div key={d.label}>
                  <h4 className="font-body text-xs tracking-wider uppercase text-foreground font-medium">{d.label}</h4>
                  <p className="font-body text-sm text-muted-foreground mt-1 leading-relaxed">{d.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {related.length > 0 && (
          <section className="max-w-6xl mx-auto px-6 py-20">
            <h2 className="font-display text-2xl font-light text-foreground mb-8">You may also like</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {related.map((rp) => (
                <Link key={rp.id} to={`/product/${rp.id}`} className="group">
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-card border border-border/30 hover-lift">
                    <img src={rp.image} alt={rp.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="mt-3 px-1">
                    <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">{rp.category}</p>
                    <h3 className="font-display text-base text-foreground mt-0.5">{rp.name}</h3>
                    <p className="font-body text-sm text-foreground/70 mt-1">${rp.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
