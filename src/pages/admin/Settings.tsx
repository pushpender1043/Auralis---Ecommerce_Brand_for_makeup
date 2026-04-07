import { useState } from "react";
import { motion } from "framer-motion";
import { Save } from "lucide-react";

const AdminSettings = () => {
  const [storeName, setStoreName] = useState("Auralis");
  const [storeEmail, setStoreEmail] = useState("hello@auralis.com");
  const [currency, setCurrency] = useState("USD");
  const [taxRate, setTaxRate] = useState("8.5");
  const [freeShipping, setFreeShipping] = useState("50");
  const [saved, setSaved] = useState(false);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const Field = ({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) => (
    <div>
      <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-border/30 bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all" />
    </div>
  );

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">Settings</h1>
        <p className="font-body text-sm text-muted-foreground mt-1">Manage your store configuration</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="rounded-2xl border border-border/20 bg-card p-6">
          <h2 className="font-display text-lg font-semibold text-foreground mb-5">General</h2>
          <div className="space-y-4">
            <Field label="Store Name" value={storeName} onChange={setStoreName} />
            <Field label="Contact Email" value={storeEmail} onChange={setStoreEmail} />
            <div>
              <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Currency</label>
              <select value={currency} onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border/30 bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40">
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border/20 bg-card p-6">
          <h2 className="font-display text-lg font-semibold text-foreground mb-5">Shipping & Tax</h2>
          <div className="space-y-4">
            <Field label="Tax Rate (%)" value={taxRate} onChange={setTaxRate} type="number" />
            <Field label="Free Shipping Minimum ($)" value={freeShipping} onChange={setFreeShipping} type="number" />
          </div>
        </div>

        <div className="rounded-2xl border border-border/20 bg-card p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-semibold text-foreground mb-5">Notifications</h2>
          <div className="space-y-4">
            {[
              { label: "Order confirmations", desc: "Send email when an order is placed" },
              { label: "Shipping updates", desc: "Notify customers when orders ship" },
              { label: "Low stock alerts", desc: "Alert when product stock is below threshold" },
            ].map((n) => (
              <div key={n.label} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-body text-sm font-medium text-foreground">{n.label}</p>
                  <p className="font-body text-xs text-muted-foreground">{n.desc}</p>
                </div>
                <label className="relative inline-flex items-center">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-10 h-5 bg-muted rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-background after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-body text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg">
          <Save size={16} /> Save Settings
        </button>
        {saved && (
          <motion.span className="font-body text-sm text-emerald-600" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
            Settings saved!
          </motion.span>
        )}
      </div>
    </div>
  );
};

export default AdminSettings;
