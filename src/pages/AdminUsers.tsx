import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, UserPlus, Shield, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/AdminLayout";
import { apiFetch } from "@/lib/api";

interface UserAccount {
    id: string;
    email: string;
    name: string;
    role: "ADMIN" | "CLIENT";
    isActive: boolean;
    clientId: string | null;
    client: { name: string; referenceId: string } | null;
    createdAt: string;
}

interface ClientOption {
    id: string;
    name: string;
    referenceId: string;
}

const AdminUsers = () => {
    const { toast } = useToast();
    const [users, setUsers] = useState<UserAccount[]>([]);
    const [clients, setClients] = useState<ClientOption[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [form, setForm] = useState({
        email: "", password: "", name: "", role: "CLIENT" as "ADMIN" | "CLIENT", clientId: "",
    });

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        setIsLoading(true);
        // Load clients for the dropdown
        const clientsRes = await apiFetch("/clients");
        if (clientsRes.ok) {
            const d = await clientsRes.json();
            setClients(d.data.map((c: any) => ({ id: c.id, name: c.name, referenceId: c.referenceId })));
        }

        // Load all users
        const usersRes = await apiFetch("/auth/users");
        if (usersRes.ok) {
            const d = await usersRes.json();
            setUsers(d.data || []);
        }
        setIsLoading(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const body: any = {
            email: form.email,
            password: form.password,
            name: form.name,
            role: form.role,
        };
        if (form.role === "CLIENT" && form.clientId) {
            body.clientId = form.clientId;
        }

        const res = await apiFetch("/auth/register", {
            method: "POST",
            body: JSON.stringify(body),
        });

        if (res.ok) {
            const d = await res.json();
            toast({ title: "User Created", description: `Account for ${form.name} (${form.email}) has been created.` });
            setDialogOpen(false);
            setForm({ email: "", password: "", name: "", role: "CLIENT", clientId: "" });
            // Add to users list
            setUsers(prev => [...prev, d.data]);
        } else {
            const d = await res.json();
            toast({ title: "Error", description: d.message || "Failed to create user.", variant: "destructive" });
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-primary flex items-center gap-2"><UserPlus className="h-6 w-6" /> User & Account Management</h1>
                        <p className="text-muted-foreground text-sm mt-1">Create and manage admin and client login accounts</p>
                    </div>
                    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                        <DialogTrigger asChild>
                            <Button><Plus className="h-4 w-4 mr-2" /> Create Account</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Create New User Account</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Full Name *</label>
                                    <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="Full Name" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Email *</label>
                                    <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required placeholder="user@example.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Password *</label>
                                    <Input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required placeholder="Min 8 characters" minLength={8} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Role *</label>
                                    <Select value={form.role} onValueChange={(v: "ADMIN" | "CLIENT") => setForm({ ...form, role: v })}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="ADMIN">Admin</SelectItem>
                                            <SelectItem value="CLIENT">Client</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                {form.role === "CLIENT" && (
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Assign to Client *</label>
                                        <Select value={form.clientId} onValueChange={v => setForm({ ...form, clientId: v })}>
                                            <SelectTrigger><SelectValue placeholder="Select a client" /></SelectTrigger>
                                            <SelectContent>
                                                {clients.map(c => (
                                                    <SelectItem key={c.id} value={c.id}>{c.name} ({c.referenceId})</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                )}
                                <Button type="submit" className="w-full">Create Account</Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        {isLoading ? (
                            <p className="text-muted-foreground text-center py-8">Loading users...</p>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Linked Client</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Created</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.map((user) => (
                                        <TableRow key={user.id}>
                                            <TableCell className="font-medium">{user.name}</TableCell>
                                            <TableCell>{user.email}</TableCell>
                                            <TableCell>
                                                <Badge variant={user.role === "ADMIN" ? "default" : "secondary"} className="flex items-center gap-1 w-fit">
                                                    {user.role === "ADMIN" ? <Shield className="h-3 w-3" /> : <User className="h-3 w-3" />}
                                                    {user.role}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{user.client ? `${user.client.name} (${user.client.referenceId})` : "—"}</TableCell>
                                            <TableCell>
                                                <Badge variant={user.isActive ? "default" : "destructive"}>
                                                    {user.isActive ? "Active" : "Inactive"}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-sm">{new Date(user.createdAt).toLocaleDateString()}</TableCell>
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

export default AdminUsers;
