import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Search, X, Upload } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface ProductForm {
  name: string;
  category: string;
  price: string;
  stock: string;
  image_url: string;
}

const AdminProducts = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ProductForm>({ name: "", category: "Lips", price: "", stock: "50", image_url: "" });
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const { data: products = [] } = useQuery({
    queryKey: ["admin-products-all"],
    queryFn: async () => {
      const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = { name: form.name, category: form.category, price: Number(form.price), stock: Number(form.stock), image_url: form.image_url };
      if (editingId) {
        await supabase.from("products").update(payload).eq("id", editingId);
      } else {
        await supabase.from("products").insert(payload);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products-all"] });
      closeForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await supabase.from("products").delete().eq("id", id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-products-all"] }),
  });

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm({ name: "", category: "Lips", price: "", stock: "50", image_url: "" });
    setPreviewUrl("");
  };

  const handleEdit = (p: any) => {
    setEditingId(p.id);
    setForm({ name: p.name, category: p.category, price: String(p.price), stock: String(p.stock), image_url: p.image_url || "" });
    setPreviewUrl(p.image_url || "");
    setShowForm(true);
  };

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `products/${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file);
    if (!error) {
      const { data } = supabase.storage.from("product-images").getPublicUrl(path);
      setForm((prev) => ({ ...prev, image_url: data.publicUrl }));
      setPreviewUrl(data.publicUrl);
    }
    setUploading(false);
  };

  const filtered = products.filter((p: any) => p.name.toLowerCase().includes(search.toLowerCase()));
  const totalStock = products.reduce((s: number, p: any) => s + (p.stock || 0), 0);
  const lowStock = products.filter((p: any) => p.stock < 15).length;

  return (
    <div>
      <motion.div className="flex items-center justify-between mb-8" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">Products</h1>
          <p className="font-body text-sm text-muted-foreground mt-1">{products.length} products · {totalStock} units in stock</p>
        </div>
        <button onClick={() => { closeForm(); setShowForm(true); }}
          className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 font-body text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg">
          <Plus size={16} /> Add Product
        </button>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Products", value: products.length, color: "text-primary" },
          { label: "Total Stock", value: totalStock, color: "text-emerald-600" },
          { label: "Low Stock", value: lowStock, color: "text-amber-600" },
          { label: "Categories", value: [...new Set(products.map((p: any) => p.category))].length, color: "text-blue-600" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border/20 bg-card p-4">
            <p className="font-body text-[10px] tracking-wider uppercase text-muted-foreground">{stat.label}</p>
            <p className={`font-display text-2xl font-semibold mt-1 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..."
          className="w-full pl-11 pr-10 py-2.5 rounded-xl border border-border/30 bg-card font-body text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all" />
        {search && <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"><X size={14} /></button>}
      </div>

      {/* Form Modal */}
      {showForm && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={closeForm}>
          <motion.div className="bg-card rounded-2xl p-6 w-full max-w-lg border border-border/20 shadow-xl max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display text-xl text-foreground mb-5">{editingId ? "Edit Product" : "New Product"}</h2>
            <div className="space-y-4">
              <div>
                <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Product Image</label>
                <div onClick={() => fileRef.current?.click()}
                  className="relative w-full h-40 rounded-xl border-2 border-dashed border-border/30 bg-background flex items-center justify-center cursor-pointer hover:border-primary/40 transition-colors overflow-hidden">
                  {previewUrl ? <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" /> : (
                    <div className="text-center"><Upload size={24} className="text-muted-foreground/40 mx-auto mb-2" /><p className="font-body text-xs text-muted-foreground/60">Click to upload</p></div>
                  )}
                  {uploading && <div className="absolute inset-0 bg-background/80 flex items-center justify-center"><div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>}
                </div>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setPreviewUrl(URL.createObjectURL(f)); handleImageUpload(f); } }} />
              </div>
              <div>
                <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border/30 bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border/30 bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40">
                    {["Lips", "Eyes", "Face", "Cheeks"].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Price (₹)</label>
                  <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border/30 bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40" />
                </div>
              </div>
              <div>
                <label className="font-body text-xs tracking-wider uppercase text-muted-foreground mb-1.5 block">Stock</label>
                <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border/30 bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={closeForm} className="flex-1 rounded-xl border border-border/30 py-3 font-body text-sm font-medium text-foreground hover:bg-secondary transition-colors">Cancel</button>
              <button onClick={() => saveMutation.mutate()} disabled={!form.name || !form.price || uploading}
                className="flex-1 rounded-xl bg-primary py-3 font-body text-sm font-semibold text-primary-foreground transition-all hover:scale-[1.02] disabled:opacity-50">
                {editingId ? "Save Changes" : "Add Product"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Table */}
      <div className="rounded-2xl border border-border/20 bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/10">
                {["Product", "Category", "Price", "Stock", "Actions"].map((h) => (
                  <th key={h} className="text-left font-body text-[10px] tracking-wider uppercase text-muted-foreground px-6 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((product: any) => (
                <tr key={product.id} className="border-b border-border/5 hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {product.image_url ? (
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-background flex-shrink-0">
                          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <span className="font-body text-xs font-medium text-primary">{product.name[0]}</span>
                        </div>
                      )}
                      <span className="font-body text-sm font-medium text-foreground">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-secondary font-body text-[10px] tracking-wider uppercase text-foreground">{product.category}</span>
                  </td>
                  <td className="px-6 py-4 font-body text-sm text-foreground">₹{product.price}</td>
                  <td className="px-6 py-4">
                    <span className={`font-body text-sm font-medium ${product.stock < 15 ? "text-amber-600" : "text-emerald-600"}`}>
                      {product.stock}
                      {product.stock < 15 && <span className="ml-1.5 px-1.5 py-0.5 rounded bg-amber-500/10 text-[9px] tracking-wider uppercase">Low</span>}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => handleEdit(product)} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"><Pencil size={14} /></button>
                      <button onClick={() => deleteMutation.mutate(product.id)} className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
