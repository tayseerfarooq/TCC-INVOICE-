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
        "user.login": "bg-blue-100 text-blue-800",
        "user.register": "bg-green-100 text-green-800",
        "user.logout": "bg-gray-100 text-gray-800",
        "client.create": "bg-emerald-100 text-emerald-800",
        "client.update": "bg-yellow-100 text-yellow-800",
        "client.deactivate": "bg-red-100 text-red-800",
        "service.create": "bg-purple-100 text-purple-800",
        "service.update": "bg-indigo-100 text-indigo-800",
        "service.delete": "bg-red-100 text-red-800",
        "task.create": "bg-cyan-100 text-cyan-800",
        "task.update": "bg-teal-100 text-teal-800",
        "task.delete": "bg-orange-100 text-orange-800",
        "document.upload": "bg-violet-100 text-violet-800",
        "document.delete": "bg-rose-100 text-rose-800",
        "invoice.create": "bg-amber-100 text-amber-800",
        "invoice.update": "bg-lime-100 text-lime-800",
        "invoice.delete": "bg-red-100 text-red-800",
        "contact.submit": "bg-sky-100 text-sky-800",
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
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
