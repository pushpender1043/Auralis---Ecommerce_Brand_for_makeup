import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Eye } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const statusColors: Record<string, string> = {
  processing: "bg-amber-500/10 text-amber-700",
  shipped: "bg-blue-500/10 text-blue-700",
  delivered: "bg-emerald-500/10 text-emerald-700",
  cancelled: "bg-red-500/10 text-red-700",
};

const AdminOrders = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState<any>(null);

  const { data: orders = [] } = useQuery({
    queryKey: ["admin-orders-list"],
    queryFn: async () => {
      const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  const updateStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      await supabase.from("orders").update({ status }).eq("id", id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-orders-list"] });
      if (selected) setSelected({ ...selected, status: selected._newStatus });
    },
  });

  const filtered = orders.filter((o: any) => {
    const matchSearch = o.order_number.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || o.status === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">Orders</h1>
        <p className="font-body text-sm text-muted-foreground mt-1">{orders.length} total orders</p>
      </motion.div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-6 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search orders..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-border/30 bg-card font-body text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {["All", "Processing", "Shipped", "Delivered", "Cancelled"].map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-full font-body text-xs font-medium tracking-wider uppercase transition-all ${
                statusFilter === s ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-secondary"
              }`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Order detail modal */}
      {selected && (
        <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => setSelected(null)}>
          <motion.div className="bg-card rounded-2xl p-6 w-full max-w-md border border-border/20 shadow-xl"
            initial={{ scale: 0.95 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}>
            <h2 className="font-display text-xl text-foreground mb-4">Order {selected.order_number}</h2>
            <div className="space-y-3">
              {[["Total", `₹${Number(selected.total).toLocaleString()}`], ["Date", new Date(selected.created_at).toLocaleDateString()]].map(([label, val]) => (
                <div key={label} className="flex justify-between">
                  <span className="font-body text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
                  <span className="font-body text-sm text-foreground">{val}</span>
                </div>
              ))}
              <div>
                <span className="font-body text-xs uppercase tracking-wider text-muted-foreground block mb-2">Update Status</span>
                <select value={selected.status} onChange={(e) => { updateStatus.mutate({ id: selected.id, status: e.target.value }); setSelected({ ...selected, status: e.target.value }); }}
                  className="w-full px-4 py-2.5 rounded-xl border border-border/30 bg-background font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 capitalize">
                  {["processing", "shipped", "delivered", "cancelled"].map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
                </select>
              </div>
            </div>
            <button onClick={() => setSelected(null)}
              className="w-full mt-6 rounded-xl border border-border/30 py-3 font-body text-sm font-medium text-foreground hover:bg-secondary transition-colors">Close</button>
          </motion.div>
        </motion.div>
      )}

      <div className="rounded-2xl border border-border/20 bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/10">
                {["Order", "Items", "Total", "Status", "Date", ""].map((h) => (
                  <th key={h} className="text-left font-body text-[10px] tracking-wider uppercase text-muted-foreground px-6 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((o: any) => (
                <tr key={o.id} className="border-b border-border/5 hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4 font-body text-sm font-medium text-foreground">{o.order_number}</td>
                  <td className="px-6 py-4 font-body text-sm text-muted-foreground">{Array.isArray(o.items) ? o.items.length : 0}</td>
                  <td className="px-6 py-4 font-body text-sm text-foreground">₹{Number(o.total).toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full font-body text-[10px] font-medium capitalize ${statusColors[o.status] || statusColors.processing}`}>{o.status}</span>
                  </td>
                  <td className="px-6 py-4 font-body text-xs text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => setSelected(o)} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"><Eye size={14} /></button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="py-8 text-center font-body text-sm text-muted-foreground">No orders found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
