import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useNavigate } from "react-router-dom";

const CartDrawer = () => {
  const { items, isOpen, close, removeItem, updateQuantity, total, count } =
    useCartStore();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-foreground/30 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          {/* Drawer */}
          <motion.aside
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-background-soft border-l border-accent/20 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-accent/20">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-accent" />
                <h2 className="font-display text-xl text-foreground">
                  Your Bag
                </h2>
                <span className="font-body text-xs text-muted-foreground">
                  ({count()} items)
                </span>
              </div>
              <button
                onClick={close}
                className="p-2 rounded-full hover:bg-secondary transition-colors"
              >
                <X size={18} className="text-foreground" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={48} className="text-muted-foreground/40 mb-4" />
                  <p className="font-display text-lg text-foreground/60">
                    Your bag is empty
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-1">
                    Discover something beautiful
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="flex gap-4 pb-4 border-b border-accent/10"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-card flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-sm text-foreground truncate">
                        {item.name}
                      </h3>
                      <p className="font-body text-sm text-primary mt-0.5">
                        ${item.price}
                      </p>
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-7 h-7 flex items-center justify-center rounded-full border border-accent/30 text-foreground hover:bg-secondary transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="font-body text-sm text-foreground w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-7 h-7 flex items-center justify-center rounded-full border border-accent/30 text-foreground hover:bg-secondary transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="self-start p-1 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X size={14} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-accent/20">
                <div className="flex justify-between mb-4">
                  <span className="font-body text-sm text-muted-foreground uppercase tracking-wider">
                    Total
                  </span>
                  <span className="font-display text-xl text-foreground">
                    ${total().toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => { close(); navigate("/checkout"); }}
                  className="w-full rounded-full bg-primary py-3.5 font-body text-sm font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg"
                >
                  Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
