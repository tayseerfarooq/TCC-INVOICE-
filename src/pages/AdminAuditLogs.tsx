import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollText, ChevronLeft, ChevronRight } from "lucide-react";
import AdminLayout from "@/components/AdminLayout";
import { apiFetch } from "@/lib/api";

interface AuditLog {
    id: string;
    userId: string | null;
    action: string;
    entityType: string;
    entityId: string | null;
    metadata: any;
    ipAddress: string | null;
    createdAt: string;
    user: { name: string; email: string } | null;
}

const AdminAuditLogs = () => {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, totalPages: 0 });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => { loadLogs(1); }, []);

    const loadLogs = async (page: number) => {
        setIsLoading(true);
        const res = await apiFetch(`/audit-logs?page=${page}&limit=20`);
        if (res.ok) {
            const d = await res.json();
            setLogs(d.data || []);
            setPagination(d.pagination);
        }
        setIsLoading(false);
    };

    const actionColors: Record<string, string> = {
        "user.login": "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300",
        "user.register": "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300",
        "user.logout": "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
        "client.create": "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300",
        "client.update": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300",
        "client.deactivate": "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300",
        "service.create": "bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300",
        "service.update": "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300",
        "service.delete": "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300",
        "task.create": "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300",
        "task.update": "bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300",
        "task.delete": "bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300",
        "document.upload": "bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300",
        "document.delete": "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300",
        "invoice.create": "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300",
        "invoice.update": "bg-lime-100 text-lime-800 dark:bg-lime-900/50 dark:text-lime-300",
        "invoice.delete": "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300",
        "contact.submit": "bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300",
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                        <ScrollText className="h-6 w-6" /> Audit Logs
                    </h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        Non-deletable record of all system actions — {pagination.total} total entries
                    </p>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        {isLoading ? (
                            <p className="text-center text-muted-foreground py-8">Loading audit logs...</p>
                        ) : (
                            <>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Timestamp</TableHead>
                                            <TableHead>Action</TableHead>
                                            <TableHead>User</TableHead>
                                            <TableHead>Details</TableHead>
                                            <TableHead>IP Address</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {logs.map((log) => (
                                            <TableRow key={log.id}>
                                                <TableCell className="text-xs whitespace-nowrap">
                                                    {new Date(log.createdAt).toLocaleString()}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge className={actionColors[log.action] || "bg-gray-100 text-gray-800"} variant="secondary">
                                                        {log.action}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-sm">
                                                    {log.user ? (
                                                        <span>{log.user.name} <span className="text-xs text-muted-foreground">({log.user.email})</span></span>
                                                    ) : (
                                                        <span className="text-muted-foreground">System</span>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-xs max-w-[250px] truncate">
                                                    {log.metadata ? (
                                                        <span title={JSON.stringify(log.metadata, null, 2)}>
                                                            {log.metadata.method} {log.metadata.path}
                                                        </span>
                                                    ) : "—"}
                                                </TableCell>
                                                <TableCell className="text-xs font-mono">{log.ipAddress || "—"}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>

                                {/* Pagination */}
                                <div className="flex items-center justify-between pt-4 border-t mt-4">
                                    <p className="text-sm text-muted-foreground">
                                        Page {pagination.page} of {pagination.totalPages} ({pagination.total} entries)
                                    </p>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline" size="sm"
                                            disabled={pagination.page <= 1}
                                            onClick={() => loadLogs(pagination.page - 1)}
                                        >
                                            <ChevronLeft className="h-4 w-4" /> Previous
                                        </Button>
                                        <Button
                                            variant="outline" size="sm"
                                            disabled={pagination.page >= pagination.totalPages}
                                            onClick={() => loadLogs(pagination.page + 1)}
                                        >
                                            Next <ChevronRight className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
};

export default AdminAuditLogs;
