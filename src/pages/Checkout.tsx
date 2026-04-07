import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag, CreditCard, Truck, Check, MapPin, Loader2, Banknote, Smartphone } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FormInput from "@/components/FormInput";
import { useCartStore } from "@/store/cartStore";
import { supabase } from "@/integrations/supabase/client";

type Step = "shipping" | "payment" | "confirmation";
type PaymentMethod = "razorpay" | "cod";

const Checkout = () => {
  const navigate = useNavigate();
  const { items, total, count, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>("shipping");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("razorpay");
  const [processing, setProcessing] = useState(false);

  const [shipping, setShipping] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    pincode: "", country: "", state: "", district: "", village: "", address: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderNumber, setOrderNumber] = useState("");
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [places, setPlaces] = useState<string[]>([]);

  // Pincode auto-fetch
  useEffect(() => {
    const pin = shipping.pincode.replace(/\D/g, "");
    if (pin.length === 6) {
      setPincodeLoading(true);
      fetch(`https://api.postalpincode.in/pincode/${pin}`)
        .then((res) => res.json())
        .then((data) => {
          if (data[0]?.Status === "Success" && data[0].PostOffice?.length > 0) {
            const po = data[0].PostOffice[0];
            const placeNames = data[0].PostOffice.map((p: any) => p.Name);
            setPlaces(placeNames);
            setShipping((prev) => ({
              ...prev,
              country: po.Country || "",
              state: po.State || "",
              district: po.District || "",
              village: placeNames.length === 1 ? placeNames[0] : prev.village,
            }));
            setErrors((prev) => { const { pincode, ...rest } = prev; return rest; });
          } else {
            setErrors((prev) => ({ ...prev, pincode: "Invalid pincode" }));
            setPlaces([]);
          }
        })
        .catch(() => {
          setErrors((prev) => ({ ...prev, pincode: "Could not fetch pincode data" }));
        })
        .finally(() => setPincodeLoading(false));
    } else {
      setPlaces([]);
      setShipping((prev) => ({ ...prev, country: "", state: "", district: "", village: "" }));
    }
  }, [shipping.pincode]);

  const validateShipping = () => {
    const errs: Record<string, string> = {};
    if (!shipping.firstName.trim()) errs.firstName = "Required";
    if (!shipping.lastName.trim()) errs.lastName = "Required";
    if (!shipping.email.trim() || !/\S+@\S+\.\S+/.test(shipping.email)) errs.email = "Valid email required";
    if (!shipping.pincode.trim() || shipping.pincode.replace(/\D/g, "").length !== 6) errs.pincode = "Valid 6-digit pincode required";
    if (!shipping.country) errs.pincode = "Enter valid pincode first";
    if (!shipping.village) errs.village = "Select your area";
    if (!shipping.address.trim()) errs.address = "Required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleShippingSubmit = () => {
    if (validateShipping()) { setStep("payment"); setErrors({}); }
  };

  const saveOrder = async (payMethod: string, razorpayId?: string) => {
    const num = Math.random().toString(36).slice(2, 10).toUpperCase();
    setOrderNumber(num);

    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      await supabase.from("orders").insert({
        user_id: session.user.id,
        order_number: num,
        status: payMethod === "cod" ? "confirmed" : "processing",
        total: total(),
        items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
        shipping_address: {
          ...shipping,
          paymentMethod: payMethod,
          razorpayPaymentId: razorpayId || null,
          fullAddress: `${shipping.address}, ${shipping.village}, ${shipping.district}, ${shipping.state}, ${shipping.country} - ${shipping.pincode}`,
        },
      });
    }

    setStep("confirmation");
    clearCart();
  };

  const handleRazorpayPayment = async () => {
    setProcessing(true);
    try {
      const { data, error } = await supabase.functions.invoke("create-razorpay-order", {
        body: {
          amount: total(),
          currency: "INR",
          receipt: `rcpt_${Date.now()}`,
        },
      });

      if (error || !data?.order) throw new Error(error?.message || "Failed to create payment order");

      // Load Razorpay script if not loaded
      if (!(window as any).Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Failed to load Razorpay"));
          document.body.appendChild(script);
        });
      }

      const options = {
        key: data.key_id,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Auralis",
        description: `Order of ${count()} items`,
        order_id: data.order.id,
        handler: async (response: any) => {
          await saveOrder("razorpay", response.razorpay_payment_id);
          setProcessing(false);
        },
        prefill: {
          name: `${shipping.firstName} ${shipping.lastName}`,
          email: shipping.email,
          contact: shipping.phone,
        },
        theme: { color: "#9e6b6a" },
        modal: {
          ondismiss: () => setProcessing(false),
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err: any) {
      setErrors({ payment: err.message || "Payment failed" });
      setProcessing(false);
    }
  };

  const handleCODPayment = async () => {
    setProcessing(true);
    await saveOrder("cod");
    setProcessing(false);
  };

  const handlePaymentSubmit = () => {
    if (paymentMethod === "razorpay") {
      handleRazorpayPayment();
    } else {
      handleCODPayment();
    }
  };

  if (items.length === 0 && step !== "confirmation") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-32 pb-28 flex flex-col items-center justify-center px-6">
          <ShoppingBag size={64} className="text-muted-foreground/30 mb-6" />
          <h1 className="font-display text-2xl text-foreground mb-2">Your bag is empty</h1>
          <p className="font-body text-sm text-muted-foreground mb-8">Add some products before checking out</p>
          <Link to="/shop" className="rounded-full bg-primary px-8 py-3 font-body text-sm font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg">
            Shop Now
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const steps: { key: Step; label: string; icon: typeof Truck }[] = [
    { key: "shipping", label: "Shipping", icon: Truck },
    { key: "payment", label: "Payment", icon: CreditCard },
    { key: "confirmation", label: "Confirmed", icon: Check },
  ];
  const stepIndex = steps.findIndex((s) => s.key === step);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 md:pt-32 pb-28 md:pb-16 px-4 md:px-12">
        <div className="max-w-5xl mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft size={16} /> Back
          </button>
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-10">Checkout</h1>

          {/* Progress */}
          <div className="flex items-center justify-center gap-0 mb-12">
            {steps.map((s, i) => (
              <div key={s.key} className="flex items-center">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-body text-xs tracking-wider uppercase transition-all ${
                  i <= stepIndex ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"
                }`}>
                  <s.icon size={14} />
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
                {i < steps.length - 1 && <div className={`w-8 md:w-16 h-px mx-1 ${i < stepIndex ? "bg-primary" : "bg-border/30"}`} />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
                {step === "shipping" && (
                  <div className="space-y-5">
                    <h2 className="font-display text-xl text-foreground mb-4">Shipping Information</h2>
                    <div className="grid grid-cols-2 gap-4">
                      <FormInput label="First Name" name="firstName" value={shipping.firstName} onChange={(v) => setShipping((p) => ({ ...p, firstName: v }))} placeholder="Jane" error={errors.firstName} />
                      <FormInput label="Last Name" name="lastName" value={shipping.lastName} onChange={(v) => setShipping((p) => ({ ...p, lastName: v }))} placeholder="Doe" error={errors.lastName} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormInput label="Email" name="email" type="email" value={shipping.email} onChange={(v) => setShipping((p) => ({ ...p, email: v }))} placeholder="jane@example.com" error={errors.email} />
                      <FormInput label="Phone (optional)" name="phone" value={shipping.phone} onChange={(v) => setShipping((p) => ({ ...p, phone: v }))} placeholder="+91 98765 43210" />
                    </div>

                    {/* Pincode-based address */}
                    <div className="rounded-2xl border border-border/20 bg-card/50 p-5 space-y-4">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={16} className="text-primary" />
                        <span className="font-body text-xs font-semibold tracking-wider uppercase text-foreground">Delivery Address</span>
                      </div>

                      <div className="relative">
                        <FormInput label="Pincode" name="pincode" value={shipping.pincode} onChange={(v) => setShipping((p) => ({ ...p, pincode: v.replace(/\D/g, "").slice(0, 6) }))} placeholder="Enter 6-digit pincode" maxLength={6} error={errors.pincode} />
                        {pincodeLoading && (
                          <Loader2 size={16} className="absolute right-4 top-8 animate-spin text-primary" />
                        )}
                      </div>

                      {shipping.country && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="space-y-4"
                        >
                          <div className="grid grid-cols-3 gap-3">
                            <FormInput label="Country" name="country" value={shipping.country} onChange={() => {}} disabled />
                            <FormInput label="State" name="state" value={shipping.state} onChange={() => {}} disabled />
                            <FormInput label="District" name="district" value={shipping.district} onChange={() => {}} disabled />
                          </div>

                          {places.length > 1 ? (
                            <div>
                              <label className="font-body text-[10px] tracking-wider uppercase text-muted-foreground mb-1.5 block">Select Area / Village</label>
                              <select
                                value={shipping.village}
                                onChange={(e) => setShipping((p) => ({ ...p, village: e.target.value }))}
                                style={{ fontSize: "16px" }}
                                className={`w-full px-4 py-3.5 rounded-xl border font-body text-sm text-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all ${
                                  errors.village ? "border-destructive" : "border-border/30"
                                }`}
                              >
                                <option value="">Choose your area...</option>
                                {places.map((p) => (
                                  <option key={p} value={p}>{p}</option>
                                ))}
                              </select>
                              {errors.village && <p className="font-body text-xs text-destructive mt-1">{errors.village}</p>}
                            </div>
                          ) : (
                            <FormInput label="Area / Village" name="village" value={shipping.village} onChange={(v) => setShipping((p) => ({ ...p, village: v }))} disabled={places.length === 1} />
                          )}

                          <FormInput label="Full Address (House No, Street, Landmark)" name="address" value={shipping.address} onChange={(v) => setShipping((p) => ({ ...p, address: v }))} placeholder="H.No 12, Main Road, Near Temple" error={errors.address} />
                        </motion.div>
                      )}
                    </div>

                    <button onClick={handleShippingSubmit}
                      className="w-full mt-4 rounded-full bg-primary py-3.5 font-body text-sm font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg">
                      Continue to Payment
                    </button>
                  </div>
                )}

                {step === "payment" && (
                  <div className="space-y-6">
                    <h2 className="font-display text-xl text-foreground mb-4">Choose Payment Method</h2>

                    {/* Payment Method Selection */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        onClick={() => setPaymentMethod("razorpay")}
                        className={`relative flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 ${
                          paymentMethod === "razorpay"
                            ? "border-primary bg-primary/5 shadow-[0_4px_20px_-4px_hsl(var(--primary)/0.2)]"
                            : "border-border/30 bg-card hover:border-primary/30"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          paymentMethod === "razorpay" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                        }`}>
                          <Smartphone size={18} />
                        </div>
                        <div className="text-left">
                          <p className="font-body text-sm font-semibold text-foreground">UPI / Card / Netbanking</p>
                          <p className="font-body text-[10px] text-muted-foreground tracking-wider uppercase">Powered by Razorpay</p>
                        </div>
                        {paymentMethod === "razorpay" && (
                          <motion.div layoutId="payment-check" className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check size={12} className="text-primary-foreground" />
                          </motion.div>
                        )}
                      </button>

                      <button
                        onClick={() => setPaymentMethod("cod")}
                        className={`relative flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 ${
                          paymentMethod === "cod"
                            ? "border-primary bg-primary/5 shadow-[0_4px_20px_-4px_hsl(var(--primary)/0.2)]"
                            : "border-border/30 bg-card hover:border-primary/30"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          paymentMethod === "cod" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                        }`}>
                          <Banknote size={18} />
                        </div>
                        <div className="text-left">
                          <p className="font-body text-sm font-semibold text-foreground">Cash on Delivery</p>
                          <p className="font-body text-[10px] text-muted-foreground tracking-wider uppercase">Pay when you receive</p>
                        </div>
                        {paymentMethod === "cod" && (
                          <motion.div layoutId="payment-check" className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check size={12} className="text-primary-foreground" />
                          </motion.div>
                        )}
                      </button>
                    </div>

                    {/* Payment Method Info */}
                    <div className="rounded-2xl border border-border/20 bg-card/50 p-5">
                      {paymentMethod === "razorpay" ? (
                        <div className="flex items-start gap-3">
                          <Smartphone size={20} className="text-primary mt-0.5" />
                          <div>
                            <p className="font-body text-sm font-medium text-foreground mb-1">Pay securely via Razorpay</p>
                            <p className="font-body text-xs text-muted-foreground leading-relaxed">
                              Pay using UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, or Net Banking. 
                              Your payment is secured with 256-bit encryption.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start gap-3">
                          <Banknote size={20} className="text-primary mt-0.5" />
                          <div>
                            <p className="font-body text-sm font-medium text-foreground mb-1">Cash on Delivery</p>
                            <p className="font-body text-xs text-muted-foreground leading-relaxed">
                              Pay with cash when your order is delivered to your doorstep. 
                              Please keep exact change ready for a smooth delivery experience.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {errors.payment && (
                      <p className="font-body text-sm text-destructive text-center">{errors.payment}</p>
                    )}

                    <div className="flex gap-3 mt-4">
                      <button onClick={() => { setStep("shipping"); setErrors({}); }}
                        className="flex-1 rounded-full border border-border/30 py-3.5 font-body text-sm font-medium tracking-wider uppercase text-foreground transition-all hover:bg-secondary">
                        Back
                      </button>
                      <button
                        onClick={handlePaymentSubmit}
                        disabled={processing}
                        className="flex-1 rounded-full bg-primary py-3.5 font-body text-sm font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 disabled:hover:scale-100"
                      >
                        {processing ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 size={16} className="animate-spin" /> Processing...
                          </span>
                        ) : paymentMethod === "cod" ? (
                          "Place Order (COD)"
                        ) : (
                          "Pay Now"
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {step === "confirmation" && (
                  <div className="text-center py-12">
                    <motion.div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6"
                      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 15 }}>
                      <Check size={32} className="text-primary" />
                    </motion.div>
                    <h2 className="font-display text-3xl text-foreground mb-3">Order Confirmed!</h2>
                    <p className="font-body text-sm text-muted-foreground max-w-md mx-auto mb-2">
                      Thank you for your purchase, {shipping.firstName}. Your order has been placed successfully.
                    </p>
                    <p className="font-body text-xs text-muted-foreground mb-8">
                      Order #{orderNumber} • Confirmation sent to {shipping.email}
                    </p>
                    <Link to="/shop" className="inline-block rounded-full bg-primary px-10 py-3.5 font-body text-sm font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg">
                      Continue Shopping
                    </Link>
                  </div>
                )}
              </motion.div>
            </div>

            {step !== "confirmation" && (
              <div className="lg:col-span-2">
                <div className="rounded-2xl border border-border/20 bg-card p-6 sticky top-28">
                  <h3 className="font-display text-lg text-foreground mb-4">Order Summary</h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-background flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-body text-sm text-foreground truncate">{item.name}</p>
                          <p className="font-body text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-body text-sm text-foreground">₹{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-border/20 pt-4 space-y-2">
                    <div className="flex justify-between font-body text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">₹{total().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-body text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-foreground">Free</span>
                    </div>
                    <div className="flex justify-between font-display text-lg pt-2 border-t border-border/20">
                      <span className="text-foreground">Total</span>
                      <span className="text-foreground">₹{total().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
