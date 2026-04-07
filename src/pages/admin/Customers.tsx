import { motion } from "framer-motion";
import { Search, Mail } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const AdminCustomers = () => {
  const [search, setSearch] = useState("");

  const { data: profiles = [] } = useQuery({
    queryKey: ["admin-customers"],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });
      return data || [];
    },
  });

  // Get order counts per user
  const { data: orderStats = {} } = useQuery({
    queryKey: ["admin-customer-orders"],
    queryFn: async () => {
      const { data } = await supabase.from("orders").select("user_id, total");
      const stats: Record<string, { count: number; spent: number }> = {};
      (data || []).forEach((o: any) => {
        if (!stats[o.user_id]) stats[o.user_id] = { count: 0, spent: 0 };
        stats[o.user_id].count++;
        stats[o.user_id].spent += Number(o.total);
      });
      return stats;
    },
  });

  const filtered = profiles.filter((c: any) => {
    const name = c.full_name || "";
    return name.toLowerCase().includes(search.toLowerCase()) || c.id.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">Customers</h1>
        <p className="font-body text-sm text-muted-foreground mt-1">{profiles.length} registered customers</p>
      </motion.div>

      <div className="relative mt-6 mb-6 max-w-sm">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customers..."
          className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-border/30 bg-card font-body text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all" />
      </div>

      <div className="rounded-2xl border border-border/20 bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/10">
                {["Customer", "Orders", "Total Spent", "Joined"].map((h) => (
                  <th key={h} className="text-left font-body text-[10px] tracking-wider uppercase text-muted-foreground px-6 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c: any) => {
                const stats = (orderStats as any)[c.id] || { count: 0, spent: 0 };
                const initials = (c.full_name || "U").split(" ").map((n: string) => n[0]).join("").toUpperCase();
                return (
                  <tr key={c.id} className="border-b border-border/5 hover:bg-secondary/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-body text-xs font-medium text-primary">{initials}</div>
                        <div>
                          <span className="font-body text-sm font-medium text-foreground block">{c.full_name || "Unnamed"}</span>
                          {c.phone && <span className="font-body text-xs text-muted-foreground">{c.phone}</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-body text-sm text-foreground">{stats.count}</td>
                    <td className="px-6 py-4 font-body text-sm font-medium text-foreground">₹{stats.spent.toLocaleString()}</td>
                    <td className="px-6 py-4 font-body text-xs text-muted-foreground">{new Date(c.created_at).toLocaleDateString()}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={4} className="py-8 text-center font-body text-sm text-muted-foreground">No customers found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCustomers;
