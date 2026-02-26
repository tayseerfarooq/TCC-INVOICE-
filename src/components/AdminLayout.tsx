import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
    Menu, X, LayoutDashboard, Users, Briefcase, FileText, CreditCard,
    ScrollText, LogOut, User, Shield, FolderOpen, UserPlus
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo-2.png";
import { clearAuth, getUserInfo, apiFetch } from "@/lib/api";

interface AdminLayoutProps {
    children: ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { toast } = useToast();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navItems = [
        { path: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { path: "/admin/clients", label: "Clients", icon: Users },
        { path: "/admin/users", label: "Users & Accounts", icon: UserPlus },
        { path: "/admin/services", label: "Services", icon: Briefcase },
        { path: "/admin/documents", label: "Documents", icon: FolderOpen },
        { path: "/admin/invoices", label: "Invoices", icon: CreditCard },
        { path: "/admin/audit-logs", label: "Audit Logs", icon: ScrollText },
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
            <nav className="fixed top-0 left-0 right-0 z-50 bg-primary text-primary-foreground border-b border-border shadow-md">
                <div className="px-4">
                    <div className="flex items-center justify-between h-14">
                        <div className="flex items-center space-x-3">
                            {/* Mobile toggle */}
                            <button className="md:hidden p-1" onClick={() => setSidebarOpen(!sidebarOpen)}>
                                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                            </button>
                            <Link to="/admin" className="flex items-center space-x-2 group">
                                <img src={logo} alt="Logo" className="h-10 w-10 object-contain invert brightness-200" />
                                <span className="text-lg font-bold">Admin Panel</span>
                            </Link>
                        </div>
                        <div className="flex items-center space-x-3">
                            <div className="hidden sm:flex items-center space-x-2 text-sm opacity-80">
                                <Shield className="h-4 w-4" />
                                <span>{userInfo?.name || "Admin"}</span>
                            </div>
                            <Button variant="secondary" size="sm" onClick={handleLogout} className="text-xs">
                                <LogOut className="h-3 w-3 mr-1" /> Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="flex pt-14">
                {/* Sidebar */}
                <aside className={`fixed top-14 bottom-0 left-0 z-40 w-60 bg-muted/50 border-r border-border transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    } md:translate-x-0 overflow-y-auto`}>
                    <div className="py-4 px-3 space-y-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setSidebarOpen(false)}
                                    className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
                                            ? "bg-primary text-primary-foreground shadow-sm"
                                            : "text-muted-foreground hover:text-foreground hover:bg-accent/20"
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
                <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />
            )}
        </div>
    );
};

export default AdminLayout;
