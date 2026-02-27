import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Briefcase, FileText, CreditCard, ScrollText, Activity } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import { apiFetch, isLoggedIn, getUserInfo } from "@/lib/api";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ clients: 0, services: 0, documents: 0, invoices: 0, auditLogs: 0 });
    const [recentLogs, setRecentLogs] = useState<any[]>([]);
    const userInfo = getUserInfo();

    useEffect(() => {
        if (!isLoggedIn() || userInfo?.role !== "ADMIN") {
            navigate("/client-login");
            return;
        }
        loadStats();
    }, []);

    const loadStats = async () => {
        const [clientsRes, servicesRes, documentsRes, invoicesRes, logsRes] = await Promise.all([
            apiFetch("/clients"),
            apiFetch("/services"),
            apiFetch("/documents"),
            apiFetch("/invoices"),
            apiFetch("/audit-logs?limit=5"),
        ]);

        if (clientsRes.ok) { const d = await clientsRes.json(); setStats(s => ({ ...s, clients: d.data?.length || 0 })); }
        if (servicesRes.ok) { const d = await servicesRes.json(); setStats(s => ({ ...s, services: d.data?.length || 0 })); }
        if (documentsRes.ok) { const d = await documentsRes.json(); setStats(s => ({ ...s, documents: d.data?.length || 0 })); }
        if (invoicesRes.ok) { const d = await invoicesRes.json(); setStats(s => ({ ...s, invoices: d.data?.length || 0 })); }
        if (logsRes.ok) {
            const d = await logsRes.json();
            setRecentLogs(d.data || []);
            setStats(s => ({ ...s, auditLogs: d.pagination?.total || 0 }));
        }
    };

    const statCards = [
        { label: "Total Clients", value: stats.clients, icon: Users, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-100/50 dark:bg-blue-900/30", border: "border-blue-200 dark:border-blue-800", link: "/admin/clients" },
        { label: "Active Services", value: stats.services, icon: Briefcase, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100/50 dark:bg-emerald-900/30", border: "border-emerald-200 dark:border-emerald-800", link: "/admin/services" },
        { label: "Documents", value: stats.documents, icon: FileText, color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-100/50 dark:bg-violet-900/30", border: "border-violet-200 dark:border-violet-800", link: "/admin/documents" },
        { label: "Invoices", value: stats.invoices, icon: CreditCard, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-100/50 dark:bg-amber-900/30", border: "border-amber-200 dark:border-amber-800", link: "/admin/invoices" },
        { label: "System Logs", value: stats.auditLogs, icon: ScrollText, color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-100/50 dark:bg-rose-900/30", border: "border-rose-200 dark:border-rose-800", link: "/admin/audit-logs" },
    ];

    return (
        <AdminLayout>
            <div className="space-y-8 pb-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-card p-6 rounded-2xl border border-border shadow-sm relative overflow-hidden">
                    <div className="relative z-10">
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Admin Dashboard</h1>
                        <p className="text-muted-foreground mt-1 text-sm">
                            Welcome back, {userInfo?.name || "Admin"}. Here's what's happening today.
                        </p>
                    </div>
                    {/* Subtle aesthetic gradient blob */}
                    <div className="absolute right-0 top-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-5 md:grid-cols-3 gap-4">
                    {statCards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <Card
                                key={card.label}
                                className={`cursor-pointer group hover:shadow-md transition-all duration-200 border-border hover:border-accent/30 overflow-hidden relative bg-card`}
                                onClick={() => navigate(card.link)}
                            >
                                <CardContent className="p-5">
                                    <div className="flex items-center justify-between">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
                                            <p className="text-3xl font-bold tracking-tight text-foreground">{card.value}</p>
                                        </div>
                                        <div className={`w-12 h-12 rounded-full ${card.bg} ${card.border} border flex items-center justify-center transition-transform group-hover:scale-110`}>
                                            <Icon className={`h-6 w-6 ${card.color}`} />
                                        </div>
                                    </div>
                                </CardContent>
                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-accent transition-all duration-300 group-hover:w-full"></div>
                            </Card>
                        );
                    })}
                </div>

                {/* Recent Activity */}
                <Card className="border-border shadow-sm overflow-hidden bg-card">
                    <CardHeader className="bg-muted/30 dark:bg-muted/10 border-b border-border py-4">
                        <CardTitle className="text-lg font-semibold flex items-center space-x-2 text-foreground">
                            <Activity className="h-5 w-5 text-accent" />
                            <span>Recent Activity Tracker</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        {recentLogs.length === 0 ? (
                            <div className="p-8 text-center text-muted-foreground text-sm">
                                No recent activity found in the system.
                            </div>
                        ) : (
                            <div className="divide-y divide-border">
                                {recentLogs.map((log: any) => (
                                    <div key={log.id} className="flex items-center justify-between p-4 hover:bg-muted/20 transition-colors">
                                        <div className="flex flex-col gap-1">
                                            <p className="text-sm font-medium text-foreground">{log.action}</p>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <span className="font-semibold text-accent">{log.user?.name || "System"}</span>
                                                <span className="h-1 w-1 rounded-full bg-border"></span>
                                                <span>{log.ipAddress}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <span className="text-xs font-medium bg-muted/50 dark:bg-muted/30 text-foreground px-2 py-1 rounded-md">
                                                {new Date(log.createdAt).toLocaleDateString()}
                                            </span>
                                            <span className="text-[11px] text-muted-foreground">
                                                {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;
