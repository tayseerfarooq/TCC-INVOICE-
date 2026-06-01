import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Users, Briefcase, FileText, CreditCard, ScrollText,
    Activity, ArrowRight, CheckCircle2, Clock, Circle,
    TrendingUp, Zap, AlertCircle, ChevronRight, BarChart3
} from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import { apiFetch, isLoggedIn, getUserInfo } from "@/lib/api";
import { useNavigate } from "react-router-dom";

interface TimelineTask {
    id: string;
    title: string;
    isCompleted: boolean;
    isCurrent: boolean;
    completedAt: string | null;
    sortOrder: number;
}

interface Service {
    id: string;
    title: string;
    status: string;
    progress: number;
    tasks: TimelineTask[];
}

interface ClientOverview {
    id: string;
    name: string;
    referenceId: string;
    isActive: boolean;
    services: Service[];
}

const STATUS_META: Record<string, { label: string; color: string; dot: string; bg: string; border: string; icon: React.ElementType }> = {
    OPEN:        { label: "Open",        color: "text-slate-500 dark:text-slate-400",   dot: "bg-slate-400",  bg: "bg-slate-100/60 dark:bg-slate-800/40",    border: "border-slate-200 dark:border-slate-700",    icon: Circle },
    IN_PROGRESS: { label: "In Progress", color: "text-blue-600 dark:text-blue-400",    dot: "bg-blue-500",   bg: "bg-blue-50/80 dark:bg-blue-900/30",        border: "border-blue-200 dark:border-blue-800",      icon: Clock },
    COMPLETED:   { label: "Completed",   color: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500", bg: "bg-emerald-50/80 dark:bg-emerald-900/30", border: "border-emerald-200 dark:border-emerald-800", icon: CheckCircle2 },
    ON_HOLD:     { label: "On Hold",     color: "text-amber-600 dark:text-amber-400",  dot: "bg-amber-500",  bg: "bg-amber-50/80 dark:bg-amber-900/30",      border: "border-amber-200 dark:border-amber-800",    icon: AlertCircle },
};

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ clients: 0, services: 0, documents: 0, invoices: 0, auditLogs: 0 });
    const [recentLogs, setRecentLogs] = useState<any[]>([]);
    const [clientOverviews, setClientOverviews] = useState<ClientOverview[]>([]);
    const [loadingOverview, setLoadingOverview] = useState(true);
    const userInfo = getUserInfo();

    useEffect(() => {
        if (!isLoggedIn() || userInfo?.role !== "ADMIN") {
            navigate("/client-login");
            return;
        }
        loadStats();
        loadClientOverviews();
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

    const loadClientOverviews = async () => {
        setLoadingOverview(true);
        const [clientsRes, servicesRes] = await Promise.all([
            apiFetch("/clients"),
            apiFetch("/services"),
        ]);

        if (clientsRes.ok && servicesRes.ok) {
            const clientsData = await clientsRes.json();
            const servicesData = await servicesRes.json();

            const allClients: any[] = clientsData.data || [];
            const allServices: any[] = servicesData.data || [];

            // Group services by clientId
            const servicesByClient: Record<string, Service[]> = {};
            allServices.forEach((svc: any) => {
                const cid = svc.client?.id;
                if (!cid) return;
                if (!servicesByClient[cid]) servicesByClient[cid] = [];
                servicesByClient[cid].push({
                    id: svc.id,
                    title: svc.title,
                    status: svc.status,
                    progress: svc.progress ?? 0,
                    tasks: svc.tasks ?? [],
                });
            });

            const overviews: ClientOverview[] = allClients
                .filter((c: any) => c.isActive)
                .map((c: any) => ({
                    id: c.id,
                    name: c.name,
                    referenceId: c.referenceId,
                    isActive: c.isActive,
                    services: servicesByClient[c.id] || [],
                }))
                .sort((a, b) => b.services.length - a.services.length); // most active first

            setClientOverviews(overviews);
        }
        setLoadingOverview(false);
    };

    const statCards = [
        { label: "Total Clients",   value: stats.clients,   icon: Users,       gradient: "from-blue-500 to-blue-700",    shadow: "shadow-blue-500/20",    link: "/admin/clients"    },
        { label: "Active Services", value: stats.services,  icon: Briefcase,   gradient: "from-emerald-500 to-emerald-700", shadow: "shadow-emerald-500/20", link: "/admin/services"   },
        { label: "Documents",       value: stats.documents, icon: FileText,    gradient: "from-violet-500 to-violet-700", shadow: "shadow-violet-500/20",  link: "/admin/documents"  },
        { label: "Invoices",        value: stats.invoices,  icon: CreditCard,  gradient: "from-amber-500 to-amber-700",   shadow: "shadow-amber-500/20",   link: "/admin/invoices"   },
        { label: "System Logs",     value: stats.auditLogs, icon: ScrollText,  gradient: "from-rose-500 to-rose-700",     shadow: "shadow-rose-500/20",    link: "/admin/audit-logs" },
    ];

    // Compute global breakdown for summary pills
    const statusCounts = { OPEN: 0, IN_PROGRESS: 0, COMPLETED: 0, ON_HOLD: 0 };
    clientOverviews.forEach(c => c.services.forEach(s => { if (statusCounts[s.status as keyof typeof statusCounts] !== undefined) statusCounts[s.status as keyof typeof statusCounts]++; }));

    return (
        <AdminLayout>
            <div className="space-y-8 pb-10">

                {/* ── Hero Header ── */}
                <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm">
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-1">Admin Control Centre</p>
                            <h1 className="text-3xl font-bold tracking-tight text-foreground">
                                Good {getGreeting()}, {userInfo?.name?.split(" ")[0] || "Admin"} 👋
                            </h1>
                            <p className="text-muted-foreground mt-1 text-sm">
                                Here's a live snapshot of all clients and services.
                            </p>
                        </div>
                        <div className="flex items-center gap-3 flex-wrap">
                            {Object.entries(statusCounts).map(([status, count]) => {
                                const meta = STATUS_META[status];
                                return (
                                    <div key={status} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${meta.bg} ${meta.border} ${meta.color}`}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                                        {count} {meta.label}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    {/* Decorative blobs */}
                    <div className="absolute right-0 top-0 w-72 h-72 bg-accent/8 rounded-full blur-3xl -mr-24 -mt-24 pointer-events-none" />
                    <div className="absolute left-1/2 bottom-0 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                </div>

                {/* ── Stats Grid ── */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {statCards.map((card, i) => {
                        const Icon = card.icon;
                        return (
                            <button
                                key={card.label}
                                onClick={() => navigate(card.link)}
                                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-left shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 focus:outline-none"
                                style={{ animationDelay: `${i * 60}ms` }}
                            >
                                {/* Gradient icon badge */}
                                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} shadow-md ${card.shadow} mb-3`}>
                                    <Icon className="h-5 w-5 text-white" />
                                </div>
                                <p className="text-2xl font-bold tracking-tight text-foreground leading-none mb-1">{card.value}</p>
                                <p className="text-xs font-medium text-muted-foreground">{card.label}</p>
                                {/* Hover arrow */}
                                <ArrowRight className="absolute bottom-4 right-4 h-4 w-4 text-muted-foreground/30 group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-200" />
                                {/* Bottom accent line */}
                                <div className={`absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r ${card.gradient} group-hover:w-full transition-all duration-400 rounded-b-2xl`} />
                            </button>
                        );
                    })}
                </div>

                {/* ── Client Service Timeline Overview ── */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5 text-accent" />
                            <h2 className="text-lg font-bold text-foreground">Client Service Overview</h2>
                            <span className="text-xs font-medium text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-full">
                                {clientOverviews.length} active clients
                            </span>
                        </div>
                        <button
                            onClick={() => navigate("/admin/services")}
                            className="flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                        >
                            Manage Services <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                    </div>

                    {loadingOverview ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                            {[1, 2, 3, 4, 5, 6].map(n => (
                                <div key={n} className="rounded-2xl border border-border bg-card p-5 animate-pulse">
                                    <div className="h-4 w-32 bg-muted rounded mb-3" />
                                    <div className="h-3 w-20 bg-muted/60 rounded mb-4" />
                                    <div className="space-y-2">
                                        <div className="h-8 bg-muted/40 rounded-lg" />
                                        <div className="h-8 bg-muted/40 rounded-lg" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : clientOverviews.length === 0 ? (
                        <Card className="border-border bg-card">
                            <CardContent className="flex flex-col items-center justify-center py-16 text-center gap-3">
                                <Users className="h-10 w-10 text-muted-foreground/40" />
                                <p className="text-muted-foreground font-medium">No active clients yet</p>
                                <p className="text-sm text-muted-foreground/60">Add clients and assign services to see their overview here.</p>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                            {clientOverviews.map((client) => (
                                <ClientCard key={client.id} client={client} onNavigate={() => navigate("/admin/services")} />
                            ))}
                        </div>
                    )}
                </div>

                {/* ── Recent Activity ── */}
                <Card className="border-border shadow-sm overflow-hidden bg-card">
                    <CardHeader className="bg-muted/30 dark:bg-muted/10 border-b border-border py-4 px-5">
                        <CardTitle className="text-base font-semibold flex items-center gap-2 text-foreground">
                            <Activity className="h-4 w-4 text-accent" />
                            Recent Activity
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        {recentLogs.length === 0 ? (
                            <div className="p-10 text-center text-muted-foreground text-sm">
                                No recent activity found.
                            </div>
                        ) : (
                            <div className="divide-y divide-border">
                                {recentLogs.map((log: any) => (
                                    <div key={log.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-muted/20 transition-colors">
                                        <div className="flex items-start gap-3">
                                            <div className="mt-0.5 h-7 w-7 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                                                <Zap className="h-3.5 w-3.5 text-accent" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-foreground">{log.action}</p>
                                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                                                    <span className="font-semibold text-accent">{log.user?.name || "System"}</span>
                                                    <span className="h-1 w-1 rounded-full bg-border inline-block" />
                                                    <span>{log.ipAddress}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right flex-shrink-0 ml-4">
                                            <p className="text-xs font-medium text-foreground">
                                                {new Date(log.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                                            </p>
                                            <p className="text-[11px] text-muted-foreground">
                                                {new Date(log.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                            </p>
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

// ─── Client Overview Card ─────────────────────────────────────────────────────

function ClientCard({ client, onNavigate }: { client: ClientOverview; onNavigate: () => void }) {
    const noServices = client.services.length === 0;

    const counts = { OPEN: 0, IN_PROGRESS: 0, COMPLETED: 0, ON_HOLD: 0 };
    client.services.forEach(s => {
        if (counts[s.status as keyof typeof counts] !== undefined) counts[s.status as keyof typeof counts]++;
    });

    const totalTasks = client.services.reduce((sum, s) => sum + s.tasks.length, 0);
    const completedTasks = client.services.reduce((sum, s) => sum + s.tasks.filter(t => t.isCompleted).length, 0);
    const overallProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return (
        <div
            onClick={onNavigate}
            className="group relative rounded-2xl border border-border bg-card shadow-sm hover:shadow-md hover:border-accent/30 transition-all duration-300 cursor-pointer overflow-hidden"
        >
            {/* Card Header */}
            <div className="flex items-start justify-between p-5 pb-3">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-bold font-mono text-muted-foreground/70 tracking-widest uppercase">
                            {client.referenceId}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-emerald-500 inline-block" title="Active" />
                    </div>
                    <h3 className="text-sm font-bold text-foreground truncate">{client.name}</h3>
                </div>
                <div className="flex-shrink-0 ml-2 flex items-center gap-1">
                    <span className="text-xs text-muted-foreground">{client.services.length} service{client.services.length !== 1 ? "s" : ""}</span>
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
                </div>
            </div>

            {/* Overall progress bar */}
            {!noServices && (
                <div className="px-5 pb-3">
                    <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] text-muted-foreground">Overall progress</span>
                        <span className="text-[11px] font-semibold text-foreground">{overallProgress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-500 to-accent rounded-full transition-all duration-700"
                            style={{ width: `${overallProgress}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Service list */}
            <div className="px-5 pb-5">
                {noServices ? (
                    <div className="flex items-center gap-2 py-3 px-3 rounded-xl bg-muted/40 text-xs text-muted-foreground">
                        <Circle className="h-3.5 w-3.5" />
                        No services assigned yet
                    </div>
                ) : (
                    <div className="space-y-2">
                        {client.services.slice(0, 4).map(service => {
                            const meta = STATUS_META[service.status] ?? STATUS_META.OPEN;
                            const StatusIcon = meta.icon;
                            const completedCount = service.tasks.filter(t => t.isCompleted).length;
                            const totalCount = service.tasks.length;

                            return (
                                <div
                                    key={service.id}
                                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border ${meta.bg} ${meta.border} transition-all`}
                                >
                                    <StatusIcon className={`h-3.5 w-3.5 flex-shrink-0 ${meta.color}`} />
                                    <span className="text-xs font-medium text-foreground flex-1 truncate">{service.title}</span>
                                    <div className="flex items-center gap-1.5 flex-shrink-0">
                                        {totalCount > 0 && (
                                            <span className="text-[10px] text-muted-foreground tabular-nums">
                                                {completedCount}/{totalCount}
                                            </span>
                                        )}
                                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${meta.bg} ${meta.color} border ${meta.border}`}>
                                            {meta.label}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                        {client.services.length > 4 && (
                            <div className="text-xs text-muted-foreground text-center py-1">
                                +{client.services.length - 4} more service{client.services.length - 4 !== 1 ? "s" : ""}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Status summary chips at the bottom */}
            {!noServices && (
                <div className="px-5 pb-4 pt-0 flex flex-wrap gap-1.5 border-t border-border pt-3">
                    {Object.entries(counts).map(([status, count]) => {
                        if (count === 0) return null;
                        const meta = STATUS_META[status];
                        return (
                            <span
                                key={status}
                                className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${meta.bg} ${meta.border} ${meta.color}`}
                            >
                                <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                                {count} {meta.label}
                            </span>
                        );
                    })}
                </div>
            )}

            {/* Hover gradient edge */}
            <div className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-blue-500 to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-l-2xl" />
        </div>
    );
}

// ─── Utility ──────────────────────────────────────────────────────────────────

function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return "morning";
    if (h < 17) return "afternoon";
    return "evening";
}

export default AdminDashboard;
