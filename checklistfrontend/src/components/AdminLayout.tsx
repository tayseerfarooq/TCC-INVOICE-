import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
    Menu, X, LayoutDashboard, Users, Briefcase, FileText, CreditCard,
    ScrollText, LogOut, Shield, FolderOpen, UserPlus, Sun, Moon
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "next-themes";
import logo from "@/assets/logo-2.png";
import { clearAuth, getUserInfo, apiFetch } from "@/lib/api";
import { useEffect } from "react";

interface AdminLayoutProps {
    children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const navItems = [
        { path: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { path: "/admin/clients", label: "Clients", icon: Users },
        { path: "/admin/users", label: "Users & Accounts", icon: UserPlus },
        { path: "/admin/services", label: "Services", icon: Briefcase },
        { path: "/admin/documents", label: "Documents", icon: FolderOpen },
        { path: "/admin/invoices", label: "Invoices", icon: CreditCard },
        { path: "/admin/audit-logs", label: "Audit Logs", icon: ScrollText },
        { path: "/admin/blog", label: "Blog", icon: FileText },
    ];

    const handleLogout = async () => {
        try {
            await apiFetch('/auth/logout', { method: 'POST' });
        } catch { }
        clearAuth();
        toast({ title: "Logged out", description: "You have been successfully logged out." });
        navigate("/client-login");
    };

    const userInfo = getUserInfo();

    return (
        <div className="min-h-screen bg-background">
            {/* Top Nav */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-sm">
                <div className="px-4 lg:px-6">
                    <div className="flex items-center justify-between h-14">
                        <div className="flex items-center gap-3">
                            {/* Mobile toggle */}
                            <button className="md:hidden p-1.5 rounded-md hover:bg-muted transition-colors text-foreground" onClick={() => setSidebarOpen(!sidebarOpen)}>
                                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </button>
                            <Link to="/admin" className="flex items-center gap-2.5 group">
                                <img src={logo} alt="Logo" className="h-8 w-auto object-contain dark:brightness-0 dark:invert" />
                                <span className="text-base font-semibold tracking-tight text-foreground">Admin Panel</span>
                            </Link>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                                <Shield className="h-3.5 w-3.5 text-accent" />
                                <span>{userInfo?.name || "Admin"}</span>
                            </div>
                            {mounted && (
                                <button
                                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                    className="p-2 rounded-full hover:bg-muted transition-colors flex items-center justify-center text-muted-foreground hover:text-foreground"
                                    aria-label="Toggle theme"
                                >
                                    {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                                </button>
                            )}
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleLogout}
                                className="text-xs border-border text-foreground hover:bg-muted"
                            >
                                <LogOut className="h-3.5 w-3.5 mr-1.5" /> Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="flex pt-14">
                {/* Sidebar */}
                <aside className={`fixed top-14 bottom-0 left-0 z-40 w-60 bg-card border-r border-border transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    } md:translate-x-0 overflow-y-auto`}>
                    <div className="py-5 px-3 space-y-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? "bg-accent text-white shadow-sm"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                        }`}
                                >
                                    <Icon className="h-4 w-4" />
                                    <span>{item.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 md:ml-60 min-h-[calc(100vh-3.5rem)]">
                    <div className="p-6 max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={() => setSidebarOpen(false)} />
            )}
        </div>
    );
};

export default AdminLayout;
