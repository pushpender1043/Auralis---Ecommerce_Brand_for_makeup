import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import WishlistButton from "@/components/WishlistButton";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { products } from "@/components/ProductGrid";

const Wishlist = () => {
  const ids = useWishlistStore((s) => s.ids);
  const addItem = useCartStore((s) => s.addItem);
  const wishlistProducts = products.filter((p) => ids.includes(p.id));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />

      <main className="pt-28 md:pt-32 pb-28 md:pb-16 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground">
              Your <span className="italic text-primary">Wishlist</span>
            </h1>
            <p className="font-body text-sm text-muted-foreground mt-3">
              {wishlistProducts.length} saved {wishlistProducts.length === 1 ? "item" : "items"}
            </p>
          </motion.div>

          {wishlistProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Heart size={64} className="text-muted-foreground/20 mb-6" />
              <p className="font-display text-xl text-foreground/60 mb-2">
                No favorites yet
              </p>
              <p className="font-body text-sm text-muted-foreground mb-8">
                Tap the heart on any product to save it here
              </p>
              <Link
                to="/shop"
                className="rounded-full bg-primary px-8 py-3 font-body text-sm font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {wishlistProducts.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  layout
                  className="group"
                >
                  <Link to={`/product/${product.id}`}>
                    <div className="relative overflow-hidden rounded-xl bg-card hover-lift hover-glow">
                      <div className="aspect-[3/4] overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="absolute top-3 right-3">
                        <WishlistButton productId={product.id} />
                      </div>
                      <div
                        className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                        onClick={(e) => e.preventDefault()}
                      >
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addItem({
                              id: product.id,
                              name: product.name,
                              price: product.price,
                              image: product.image,
                            });
                          }}
                          className="w-full bg-primary py-3 font-body text-xs font-semibold tracking-wider uppercase text-primary-foreground"
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </Link>
                  <div className="mt-3 px-1">
                    <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                      {product.category}
                    </p>
                    <h3 className="font-display text-base text-foreground mt-0.5">
                      {product.name}
                    </h3>
                    <p className="font-body text-sm text-foreground/70 mt-1">
                      ${product.price}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Wishlist;
