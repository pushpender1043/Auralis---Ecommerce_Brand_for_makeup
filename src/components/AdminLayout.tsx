import { useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import {
  LayoutDashboard, Package, ClipboardList, Users, Settings,
  ChevronLeft, ChevronRight, LogOut, ShieldAlert,
} from "lucide-react";
import { useAdminGuard } from "@/hooks/useAdminGuard";

const navItems = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Products", path: "/admin/products", icon: Package },
  { label: "Orders", path: "/admin/orders", icon: ClipboardList },
  { label: "Customers", path: "/admin/customers", icon: Users },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { loading, isAdmin } = useAdminGuard();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <ShieldAlert size={48} className="text-destructive/60" />
        <h1 className="font-display text-2xl text-foreground">Access Denied</h1>
        <p className="font-body text-sm text-muted-foreground">You don't have admin privileges.</p>
        <Link to="/" className="font-body text-sm text-primary hover:underline">Back to Store</Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside
        className={`fixed top-0 left-0 bottom-0 z-40 flex flex-col border-r border-border/20 bg-card transition-all duration-300 ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-5 border-b border-border/20">
          {!collapsed && (
            <Link to="/" className="font-display text-sm tracking-[0.2em] text-foreground uppercase">
              Auralis
            </Link>
          )}
          <button onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        <nav className="flex-1 py-4 px-2 space-y-1">
          {navItems.map((item) => {
            const active = item.path === "/admin"
              ? location.pathname === "/admin"
              : location.pathname.startsWith(item.path);
            return (
              <Link key={item.path} to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm transition-all ${
                  active ? "bg-primary text-primary-foreground font-medium" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                } ${collapsed ? "justify-center" : ""}`}
                title={collapsed ? item.label : undefined}>
                <item.icon size={18} />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-2 border-t border-border/20">
          <Link to="/"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-body text-sm text-muted-foreground hover:bg-secondary hover:text-foreground transition-all ${
              collapsed ? "justify-center" : ""
            }`}>
            <LogOut size={18} />
            {!collapsed && <span>Back to Store</span>}
          </Link>
        </div>
      </aside>

      <main className={`flex-1 transition-all duration-300 ${collapsed ? "ml-16" : "ml-60"}`}>
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
