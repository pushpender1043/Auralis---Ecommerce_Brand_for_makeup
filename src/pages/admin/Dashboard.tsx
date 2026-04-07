import { motion } from "framer-motion";
import { DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const statusColors: Record<string, string> = {
  processing: "bg-amber-500/10 text-amber-700",
  shipped: "bg-blue-500/10 text-blue-700",
  delivered: "bg-emerald-500/10 text-emerald-700",
  cancelled: "bg-red-500/10 text-red-700",
};

const AdminDashboard = () => {
  const { data: orders = [] } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: async () => {
      const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(5);
      return data || [];
    },
  });

  const { data: allOrders = [] } = useQuery({
    queryKey: ["admin-all-orders"],
    queryFn: async () => {
      const { data } = await supabase.from("orders").select("*");
      return data || [];
    },
  });

  const { data: customers = [] } = useQuery({
    queryKey: ["admin-customers-count"],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("id");
      return data || [];
    },
  });

  const { data: products = [] } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const { data } = await supabase.from("products").select("*").order("stock", { ascending: true }).limit(4);
      return data || [];
    },
  });

  const totalRevenue = allOrders.reduce((s, o) => s + Number(o.total), 0);
  const avgOrder = allOrders.length > 0 ? totalRevenue / allOrders.length : 0;

  const stats = [
    { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, change: "+12.5%", up: true, icon: DollarSign },
    { label: "Total Orders", value: String(allOrders.length), change: "+8.2%", up: true, icon: ShoppingBag },
    { label: "Customers", value: String(customers.length), change: "+18.7%", up: true, icon: Users },
    { label: "Avg. Order", value: `₹${avgOrder.toFixed(0)}`, change: "-2.4%", up: false, icon: TrendingUp },
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-foreground">Dashboard</h1>
        <p className="font-body text-sm text-muted-foreground mt-1">Welcome back. Here's what's happening today.</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="rounded-2xl border border-border/20 bg-card p-5 hover-lift">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <stat.icon size={18} className="text-primary" />
              </div>
              <span className={`flex items-center gap-1 font-body text-xs font-medium ${stat.up ? "text-emerald-600" : "text-red-500"}`}>
                {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {stat.change}
              </span>
            </div>
            <p className="font-display text-2xl font-semibold text-foreground">{stat.value}</p>
            <p className="font-body text-xs text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 rounded-2xl border border-border/20 bg-card p-6">
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border/10">
                  {["Order", "Total", "Status", "Date"].map((h) => (
                    <th key={h} className="text-left font-body text-[10px] tracking-wider uppercase text-muted-foreground pb-3 pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-border/5 hover:bg-secondary/30 transition-colors">
                    <td className="py-3 pr-4 font-body text-sm font-medium text-foreground">{o.order_number}</td>
                    <td className="py-3 pr-4 font-body text-sm text-foreground">₹{Number(o.total).toLocaleString()}</td>
                    <td className="py-3 pr-4">
                      <span className={`px-2.5 py-1 rounded-full font-body text-[10px] font-medium capitalize ${statusColors[o.status] || statusColors.processing}`}>{o.status}</span>
                    </td>
                    <td className="py-3 font-body text-xs text-muted-foreground">{new Date(o.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr><td colSpan={4} className="py-8 text-center font-body text-sm text-muted-foreground">No orders yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-border/20 bg-card p-6">
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">Low Stock Products</h2>
          <div className="space-y-4">
            {products.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center font-body text-xs font-medium text-primary">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm text-foreground truncate">{p.name}</p>
                  <p className={`font-body text-xs ${p.stock < 15 ? "text-amber-600" : "text-muted-foreground"}`}>{p.stock} in stock</p>
                </div>
                <span className="font-body text-sm font-medium text-foreground">₹{Number(p.price).toLocaleString()}</span>
              </div>
            ))}
            {products.length === 0 && <p className="font-body text-sm text-muted-foreground">No products yet</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
