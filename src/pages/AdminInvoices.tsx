import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, CreditCard, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/AdminLayout";
import { apiFetch } from "@/lib/api";

interface Invoice {
    id: string;
    invoiceNumber: string;
    amount: number;
    status: string;
    dueDate: string | null;
    paidAt: string | null;
    client: { name: string; referenceId: string };
    createdAt: string;
}

interface ClientOption { id: string; name: string; referenceId: string; }

const AdminInvoices = () => {
    const { toast } = useToast();
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [clients, setClients] = useState<ClientOption[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
    const [form, setForm] = useState({
        clientId: "", invoiceNumber: "", amount: "", status: "PENDING", dueDate: "",
    });

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        setIsLoading(true);
        const [invRes, cliRes] = await Promise.all([apiFetch("/invoices"), apiFetch("/clients")]);
        if (invRes.ok) { const d = await invRes.json(); setInvoices(d.data || []); }
        if (cliRes.ok) { const d = await cliRes.json(); setClients(d.data.map((c: any) => ({ id: c.id, name: c.name, referenceId: c.referenceId }))); }
        setIsLoading(false);
    };

    const openCreate = () => {
        setEditingInvoice(null);
        setForm({ clientId: "", invoiceNumber: "", amount: "", status: "PENDING", dueDate: "" });
        setDialogOpen(true);
    };

    const openEdit = (inv: Invoice) => {
        setEditingInvoice(inv);
        setForm({
            clientId: "", // can't change client on edit
            invoiceNumber: inv.invoiceNumber,
            amount: inv.amount.toString(),
            status: inv.status,
            dueDate: inv.dueDate ? inv.dueDate.split("T")[0] : "",
        });
        setDialogOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const isEdit = !!editingInvoice;
        const body: any = {
            invoiceNumber: form.invoiceNumber,
            amount: parseFloat(form.amount),
            status: form.status,
        };
        if (form.dueDate) body.dueDate = new Date(form.dueDate).toISOString();
        if (!isEdit) body.clientId = form.clientId;

        const url = isEdit ? `/invoices/${editingInvoice!.id}` : "/invoices";
        const method = isEdit ? "PATCH" : "POST";
        const res = await apiFetch(url, { method, body: JSON.stringify(body) });

        if (res.ok) {
            toast({ title: isEdit ? "Invoice Updated" : "Invoice Created" });
            setDialogOpen(false);
            loadData();
        } else {
            const d = await res.json();
            toast({ title: "Error", description: d.message, variant: "destructive" });
        }
    };

    const handleDelete = async (inv: Invoice) => {
        if (!confirm(`Delete invoice "${inv.invoiceNumber}"?`)) return;
        const res = await apiFetch(`/invoices/${inv.id}`, { method: "DELETE" });
        if (res.ok) { toast({ title: "Invoice Deleted" }); loadData(); }
    };

    const statusColors: Record<string, string> = {
        PENDING: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300",
        PAID: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300",
        OVERDUE: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300",
        CANCELLED: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><CreditCard className="h-6 w-6" /> Invoice Management</h1>
                        <p className="text-muted-foreground text-sm mt-1">{invoices.length} invoices</p>
                    </div>
                    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                        <DialogTrigger asChild><Button onClick={openCreate}><Plus className="h-4 w-4 mr-2" /> Create Invoice</Button></DialogTrigger>
                        <DialogContent>
                            <DialogHeader><DialogTitle>{editingInvoice ? "Edit Invoice" : "Create Invoice"}</DialogTitle></DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {!editingInvoice && (
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Client *</label>
                                        <Select value={form.clientId} onValueChange={v => setForm({ ...form, clientId: v })}>
                                            <SelectTrigger><SelectValue placeholder="Select client" /></SelectTrigger>
                                            <SelectContent>
                                                {clients.map(c => (<SelectItem key={c.id} value={c.id}>{c.name} ({c.referenceId})</SelectItem>))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                )}
                                <div>
                                    <label className="block text-sm font-medium mb-1">Invoice Number *</label>
                                    <Input value={form.invoiceNumber} onChange={e => setForm({ ...form, invoiceNumber: e.target.value })} required placeholder="INV-2024-001" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Amount (₹) *</label>
                                    <Input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} required placeholder="25000" step="0.01" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <Select value={form.status} onValueChange={v => setForm({ ...form, status: v })}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="PENDING">Pending</SelectItem>
                                            <SelectItem value="PAID">Paid</SelectItem>
                                            <SelectItem value="OVERDUE">Overdue</SelectItem>
                                            <SelectItem value="CANCELLED">Cancelled</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Due Date</label>
                                    <Input type="date" value={form.dueDate} onChange={e => setForm({ ...form, dueDate: e.target.value })} />
                                </div>
                                <Button type="submit" className="w-full">{editingInvoice ? "Update Invoice" : "Create Invoice"}</Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        {isLoading ? (
                            <p className="text-center text-muted-foreground py-8">Loading invoices...</p>
                        ) : invoices.length === 0 ? (
                            <p className="text-center text-muted-foreground py-8">No invoices yet.</p>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Invoice #</TableHead>
                                        <TableHead>Client</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Due Date</TableHead>
                                        <TableHead>Created</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {invoices.map((inv) => (
                                        <TableRow key={inv.id}>
                                            <TableCell className="font-mono text-sm">{inv.invoiceNumber}</TableCell>
                                            <TableCell>{inv.client?.name}</TableCell>
                                            <TableCell className="font-medium">₹{inv.amount.toLocaleString()}</TableCell>
                                            <TableCell>
                                                <Badge className={statusColors[inv.status] || ""}>{inv.status}</Badge>
                                            </TableCell>
                                            <TableCell>{inv.dueDate ? new Date(inv.dueDate).toLocaleDateString() : "—"}</TableCell>
                                            <TableCell>{new Date(inv.createdAt).toLocaleDateString()}</TableCell>
                                            <TableCell>
                                                <div className="flex gap-1">
                                                    <Button variant="ghost" size="sm" onClick={() => openEdit(inv)}><Edit className="h-4 w-4" /></Button>
                                                    <Button variant="ghost" size="sm" onClick={() => handleDelete(inv)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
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

export default AdminInvoices;
