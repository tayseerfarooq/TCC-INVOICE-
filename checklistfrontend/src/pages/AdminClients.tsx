import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/AdminLayout";
import { apiFetch } from "@/lib/api";

interface Client {
    id: string;
    referenceId: string;
    name: string;
    email: string;
    phone: string | null;
    isActive: boolean;
    createdAt: string;
    _count: { services: number; documents: number; invoices: number };
}

const AdminClients = () => {
    const { toast } = useToast();
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingClient, setEditingClient] = useState<Client | null>(null);
    const [form, setForm] = useState({ referenceId: "", name: "", email: "", phone: "" });

    useEffect(() => { loadClients(); }, []);

    const loadClients = async () => {
        setIsLoading(true);
        const res = await apiFetch("/clients");
        if (res.ok) { const d = await res.json(); setClients(d.data || []); }
        setIsLoading(false);
    };

    const openCreate = () => {
        setEditingClient(null);
        setForm({ referenceId: "", name: "", email: "", phone: "" });
        setDialogOpen(true);
    };

    const openEdit = (client: Client) => {
        setEditingClient(client);
        setForm({ referenceId: client.referenceId, name: client.name, email: client.email || "", phone: client.phone || "" });
        setDialogOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const isEdit = !!editingClient;
        const url = isEdit ? `/clients/${editingClient!.id}` : "/clients";
        const method = isEdit ? "PATCH" : "POST";

        const res = await apiFetch(url, {
            method,
            body: JSON.stringify(form),
        });

        if (res.ok) {
            toast({ title: isEdit ? "Client Updated" : "Client Created", description: `${form.name} has been ${isEdit ? "updated" : "created"}.` });
            setDialogOpen(false);
            loadClients();
        } else {
            const d = await res.json();
            toast({ title: "Error", description: d.message || "Failed to save client.", variant: "destructive" });
        }
    };

    const handleDeactivate = async (client: Client) => {
        if (!confirm(`Deactivate "${client.name}"?`)) return;
        const res = await apiFetch(`/clients/${client.id}`, { method: "DELETE" });
        if (res.ok) {
            toast({ title: "Client Deactivated", description: `${client.name} has been deactivated.` });
            loadClients();
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Users className="h-6 w-6" /> Client Management</h1>
                        <p className="text-muted-foreground text-sm mt-1">{clients.length} clients registered</p>
                    </div>
                    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                        <DialogTrigger asChild>
                            <Button onClick={openCreate}><Plus className="h-4 w-4 mr-2" /> Add Client</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>{editingClient ? "Edit Client" : "Add New Client"}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Reference ID *</label>
                                    <Input value={form.referenceId} onChange={e => setForm({ ...form, referenceId: e.target.value })} required placeholder="CHK-2024-002" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Name *</label>
                                    <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="Client Name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email *</label>
                                    <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required placeholder="client@example.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Phone</label>
                                    <Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 9876543210" />
                                </div>
                                <Button type="submit" className="w-full">{editingClient ? "Update Client" : "Create Client"}</Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        {isLoading ? (
                            <p className="text-muted-foreground text-center py-8">Loading clients...</p>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Reference ID</TableHead>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Phone</TableHead>
                                        <TableHead>Services</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {clients.map((client) => (
                                        <TableRow key={client.id}>
                                            <TableCell className="font-mono text-sm">{client.referenceId}</TableCell>
                                            <TableCell className="font-medium">{client.name}</TableCell>
                                            <TableCell>{client.email}</TableCell>
                                            <TableCell>{client.phone || "—"}</TableCell>
                                            <TableCell>{client._count.services}</TableCell>
                                            <TableCell>
                                                <Badge variant={client.isActive ? "default" : "destructive"}>
                                                    {client.isActive ? "Active" : "Inactive"}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex space-x-2">
                                                    <Button variant="ghost" size="sm" onClick={() => openEdit(client)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    {client.isActive && (
                                                        <Button variant="ghost" size="sm" onClick={() => handleDeactivate(client)}>
                                                            <Trash2 className="h-4 w-4 text-red-500" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
};

export default AdminClients;
