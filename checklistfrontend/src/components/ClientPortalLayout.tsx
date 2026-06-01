import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, LayoutDashboard, FileText, LogOut, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/newish.png";
import { clearAuth, getUserInfo, apiFetch } from "@/lib/api";

interface ClientPortalLayoutProps {
  children: ReactNode;
}

const ClientPortalLayout = ({ children }: ClientPortalLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { path: "/client-dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/client-documents", label: "Documents", icon: FileText },
  ];

  const handleLogout = async () => {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch { }
    clearAuth();
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    navigate("/client-portal");
  };

  const userInfo = getUserInfo();

  return (
    <div className="min-h-screen bg-background">
      {/* ── Navbar — matches home page height & logo ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo — same asset & sizing as Navigation.tsx */}
            <Link to="/" className="flex items-center group flex-shrink-0 py-2">
              <img
                src={logo}
                alt="The Checklist Co."
                className="h-7 md:h-9 w-auto object-contain transition-all duration-300 group-hover:opacity-80 group-hover:scale-[1.02] drop-shadow-sm"
                loading="lazy"
              />
            </Link>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Welcome chip */}
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/8 dark:bg-accent/10 border border-accent/15 text-sm font-medium text-foreground">
                <User className="h-3.5 w-3.5 text-accent" />
                <span>{userInfo?.name || "Client"}</span>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="text-sm font-medium hover:bg-destructive/5 hover:text-destructive hover:border-destructive/30 transition-all"
              >
                <LogOut className="h-4 w-4 mr-1.5" />
                Logout
              </Button>

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle menu"
              >
                {sidebarOpen ? (
                  <X className="h-5 w-5 text-foreground" />
                ) : (
                  <Menu className="h-5 w-5 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex pt-[72px]">
        {/* ── Sidebar ── */}
        <aside
          className={`fixed top-[72px] bottom-0 left-0 z-40 w-64
            bg-background dark:bg-background
            border-r border-border
            transform transition-transform duration-200 ease-in-out
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            md:translate-x-0`}
        >
          <div className="flex flex-col h-full py-6">
            {/* Portal label */}
            <div className="px-5 mb-4">
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
                Client Portal
              </p>
            </div>

            <nav className="flex-1 px-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                      ${isActive
                        ? "bg-accent text-white shadow-sm shadow-accent/25"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                      }`}
                  >
                    <Icon className="h-4.5 w-4.5 shrink-0" style={{ width: '18px', height: '18px' }} />
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/60" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Bottom user card */}
            <div className="px-3 mt-6">
              <div className="rounded-xl bg-muted/50 dark:bg-muted/30 border border-border p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                  <User className="h-4 w-4 text-accent" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{userInfo?.name || "Client"}</p>
                  <p className="text-xs text-muted-foreground truncate">{userInfo?.email || ""}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="flex-1 md:ml-64 min-h-[calc(100vh-72px)]">
          <div className="p-6 lg:p-8 max-w-6xl">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default ClientPortalLayout;