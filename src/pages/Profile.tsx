import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import FormInput from "@/components/FormInput";
import {
  User, Package, MapPin, Settings, LogOut, Plus, Trash2, Edit2, Check, X,
} from "lucide-react";

type Tab = "orders" | "addresses" | "settings";

interface Profile { full_name: string; phone: string; }
interface Address {
  id: string; label: string; first_name: string; last_name: string;
  address: string; city: string; state: string; zip: string; country: string;
  phone: string; is_default: boolean;
}
interface Order {
  id: string; order_number: string; status: string; total: number;
  items: any[]; created_at: string;
}

const tabs: { key: Tab; label: string; icon: typeof Package }[] = [
  { key: "orders", label: "Orders", icon: Package },
  { key: "addresses", label: "Addresses", icon: MapPin },
  { key: "settings", label: "Account", icon: Settings },
];

const statusColors: Record<string, string> = {
  processing: "bg-amber-500/10 text-amber-600",
  shipped: "bg-blue-500/10 text-blue-600",
  delivered: "bg-emerald-500/10 text-emerald-600",
  cancelled: "bg-red-500/10 text-red-600",
};

const ProfilePage = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("orders");
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState("");
  const [profile, setProfile] = useState<Profile>({ full_name: "", phone: "" });
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [editAddr, setEditAddr] = useState<Address | null>(null);
  const [addrForm, setAddrForm] = useState({
    label: "Home", first_name: "", last_name: "", address: "",
    city: "", state: "", zip: "", country: "", phone: "", is_default: false,
  });

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate("/login"); return; }
      setUserId(session.user.id);
      setUserEmail(session.user.email || "");

      const [profileRes, ordersRes, addressRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", session.user.id).single(),
        supabase.from("orders").select("*").eq("user_id", session.user.id).order("created_at", { ascending: false }),
        supabase.from("addresses").select("*").eq("user_id", session.user.id).order("is_default", { ascending: false }),
      ]);
      if (profileRes.data) setProfile({ full_name: profileRes.data.full_name || "", phone: profileRes.data.phone || "" });
      if (ordersRes.data) setOrders(ordersRes.data as any);
      if (addressRes.data) setAddresses(addressRes.data as any);
    };
    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      if (!session) navigate("/login");
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSaveProfile = async () => {
    if (!userId) return;
    setSaving(true);
    await supabase.from("profiles").update({
      full_name: profile.full_name, phone: profile.phone, updated_at: new Date().toISOString(),
    }).eq("id", userId);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = async () => { await supabase.auth.signOut(); navigate("/"); };

  const openAddrForm = (addr?: Address) => {
    if (addr) {
      setEditAddr(addr);
      setAddrForm({ label: addr.label, first_name: addr.first_name, last_name: addr.last_name, address: addr.address, city: addr.city, state: addr.state, zip: addr.zip, country: addr.country, phone: addr.phone || "", is_default: addr.is_default });
    } else {
      setEditAddr(null);
      setAddrForm({ label: "Home", first_name: "", last_name: "", address: "", city: "", state: "", zip: "", country: "", phone: "", is_default: false });
    }
    setShowAddrForm(true);
  };

  const handleSaveAddr = async () => {
    if (!userId) return;
    setSaving(true);
    if (editAddr) {
      await supabase.from("addresses").update(addrForm).eq("id", editAddr.id);
    } else {
      await supabase.from("addresses").insert({ ...addrForm, user_id: userId });
    }
    const { data } = await supabase.from("addresses").select("*").eq("user_id", userId).order("is_default", { ascending: false });
    if (data) setAddresses(data as any);
    setShowAddrForm(false);
    setSaving(false);
  };

  const handleDeleteAddr = async (id: string) => {
    await supabase.from("addresses").delete().eq("id", id);
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CartDrawer />
      <main className="pt-28 md:pt-32 pb-28 md:pb-16 px-4 md:px-12">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <User size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">{profile.full_name || "Your Account"}</h1>
                <p className="font-body text-sm text-muted-foreground">{userEmail}</p>
              </div>
            </div>
          </motion.div>

          <div className="flex items-center gap-2 mb-8 flex-wrap">
            {tabs.map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-xs font-medium tracking-wider uppercase transition-all ${
                  tab === t.key ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}>
                <t.icon size={14} /> {t.label}
              </button>
            ))}
            <button onClick={handleLogout}
              className="ml-auto flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-xs font-medium tracking-wider uppercase text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all">
              <LogOut size={14} /> Sign Out
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              {tab === "orders" && (
                <div>
                  {orders.length === 0 ? (
                    <div className="text-center py-20">
                      <Package size={48} className="text-muted-foreground/20 mx-auto mb-4" />
                      <p className="font-body text-muted-foreground">No orders yet</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((o) => (
                        <div key={o.id} className="rounded-2xl border border-border/20 bg-card p-5">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="font-body text-xs text-muted-foreground">Order #{o.order_number}</p>
                              <p className="font-body text-[10px] text-muted-foreground/60">{new Date(o.created_at).toLocaleDateString()}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`px-3 py-1 rounded-full font-body text-[10px] font-medium tracking-wider uppercase ${statusColors[o.status] || "bg-muted text-muted-foreground"}`}>{o.status}</span>
                              <span className="font-display text-lg text-foreground">${Number(o.total).toFixed(2)}</span>
                            </div>
                          </div>
                          <div className="flex gap-2 overflow-x-auto">
                            {(o.items as any[]).map((item: any, i: number) => (
                              <div key={i} className="w-12 h-12 rounded-lg overflow-hidden bg-background flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === "addresses" && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-xl text-foreground">Saved Addresses</h2>
                    <button onClick={() => openAddrForm()}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary font-body text-xs font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-[1.02]">
                      <Plus size={14} /> Add Address
                    </button>
                  </div>

                  <AnimatePresence>
                    {showAddrForm && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden mb-6">
                        <div className="rounded-2xl border border-border/20 bg-card p-5 space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="font-display text-lg text-foreground">{editAddr ? "Edit" : "New"} Address</h3>
                            <button onClick={() => setShowAddrForm(false)} className="text-muted-foreground hover:text-foreground"><X size={16} /></button>
                          </div>
                          <FormInput label="Label (Home, Work...)" name="addrLabel" value={addrForm.label} onChange={(v) => setAddrForm((p) => ({ ...p, label: v }))} />
                          <div className="grid grid-cols-2 gap-3">
                            <FormInput label="First Name" name="addrFirst" value={addrForm.first_name} onChange={(v) => setAddrForm((p) => ({ ...p, first_name: v }))} />
                            <FormInput label="Last Name" name="addrLast" value={addrForm.last_name} onChange={(v) => setAddrForm((p) => ({ ...p, last_name: v }))} />
                          </div>
                          <FormInput label="Address" name="addrAddress" value={addrForm.address} onChange={(v) => setAddrForm((p) => ({ ...p, address: v }))} />
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <FormInput label="City" name="addrCity" value={addrForm.city} onChange={(v) => setAddrForm((p) => ({ ...p, city: v }))} className="col-span-1 md:col-span-2" />
                            <FormInput label="State" name="addrState" value={addrForm.state} onChange={(v) => setAddrForm((p) => ({ ...p, state: v }))} />
                            <FormInput label="ZIP" name="addrZip" value={addrForm.zip} onChange={(v) => setAddrForm((p) => ({ ...p, zip: v }))} />
                          </div>
                          <FormInput label="Country" name="addrCountry" value={addrForm.country} onChange={(v) => setAddrForm((p) => ({ ...p, country: v }))} />
                          <div className="flex items-center gap-2">
                            <input type="checkbox" checked={addrForm.is_default} onChange={(e) => setAddrForm((p) => ({ ...p, is_default: e.target.checked }))} className="rounded border-border/30" />
                            <span className="font-body text-xs text-muted-foreground">Default address</span>
                          </div>
                          <button onClick={handleSaveAddr} disabled={saving || !addrForm.address}
                            className="w-full rounded-full bg-primary py-3 font-body text-xs font-semibold tracking-wider uppercase text-primary-foreground disabled:opacity-50">
                            {saving ? "Saving..." : "Save Address"}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {addresses.length === 0 && !showAddrForm ? (
                    <div className="text-center py-20">
                      <MapPin size={48} className="text-muted-foreground/20 mx-auto mb-4" />
                      <p className="font-body text-muted-foreground">No saved addresses</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {addresses.map((a) => (
                        <div key={a.id} className="rounded-2xl border border-border/20 bg-card p-5 relative group">
                          {a.is_default && (
                            <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-primary/10 font-body text-[9px] font-medium tracking-wider uppercase text-primary">Default</span>
                          )}
                          <p className="font-body text-xs font-medium tracking-wider uppercase text-muted-foreground mb-2">{a.label}</p>
                          <p className="font-body text-sm text-foreground">{a.first_name} {a.last_name}</p>
                          <p className="font-body text-sm text-muted-foreground">{a.address}</p>
                          <p className="font-body text-sm text-muted-foreground">{a.city}, {a.state} {a.zip}</p>
                          <p className="font-body text-sm text-muted-foreground">{a.country}</p>
                          <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => openAddrForm(a)} className="p-1.5 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground"><Edit2 size={14} /></button>
                            <button onClick={() => handleDeleteAddr(a.id)} className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive"><Trash2 size={14} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === "settings" && (
                <div className="max-w-lg">
                  <h2 className="font-display text-xl text-foreground mb-6">Account Settings</h2>
                  <div className="space-y-5">
                    <FormInput label="Email" name="settingsEmail" value={userEmail} onChange={() => {}} disabled />
                    <FormInput label="Full Name" name="settingsName" value={profile.full_name} onChange={(v) => setProfile((p) => ({ ...p, full_name: v }))} />
                    <FormInput label="Phone" name="settingsPhone" value={profile.phone} onChange={(v) => setProfile((p) => ({ ...p, phone: v }))} placeholder="+91 98765 43210" />
                    <button onClick={handleSaveProfile} disabled={saving}
                      className="w-full rounded-full bg-primary py-3.5 font-body text-sm font-semibold tracking-wider uppercase text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2">
                      {saved ? <><Check size={14} /> Saved!</> : saving ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
