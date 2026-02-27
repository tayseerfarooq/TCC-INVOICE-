import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, UserPlus, Shield, User, KeyRound, Eye, EyeOff, Lock } from "lucide-react";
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

    // Password change state
    const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<UserAccount | null>(null);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isChangingPassword, setIsChangingPassword] = useState(false);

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

    const openPasswordDialog = (user: UserAccount) => {
        setSelectedUser(user);
        setNewPassword("");
        setConfirmPassword("");
        setShowNewPassword(false);
        setShowConfirmPassword(false);
        setPasswordDialogOpen(true);
    };

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            toast({ title: "Passwords Don't Match", description: "New password and confirmation must match.", variant: "destructive" });
            return;
        }

        if (newPassword.length < 8) {
            toast({ title: "Password Too Short", description: "Password must be at least 8 characters.", variant: "destructive" });
            return;
        }

        setIsChangingPassword(true);

        try {
            const res = await apiFetch(`/auth/users/${selectedUser!.id}/password`, {
                method: "PATCH",
                body: JSON.stringify({ newPassword }),
            });

            if (res.ok) {
                const d = await res.json();
                toast({
                    title: "Password Reset Successful",
                    description: d.message || `Password for ${selectedUser!.name} has been changed.`,
                });
                setPasswordDialogOpen(false);
                setNewPassword("");
                setConfirmPassword("");
            } else {
                const d = await res.json();
                toast({
                    title: "Error",
                    description: d.message || "Failed to change password.",
                    variant: "destructive",
                });
            }
        } catch {
            toast({ title: "Error", description: "An unexpected error occurred.", variant: "destructive" });
        } finally {
            setIsChangingPassword(false);
        }
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><UserPlus className="h-6 w-6" /> User & Account Management</h1>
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
                                        <TableHead>Actions</TableHead>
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
                                            <TableCell>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => openPasswordDialog(user)}
                                                    className="text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-900/20"
                                                    title="Reset Password"
                                                >
                                                    <KeyRound className="h-4 w-4 mr-1" />
                                                    <span className="text-xs">Reset Password</span>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>

                {/* Password Reset Dialog */}
                <Dialog open={passwordDialogOpen} onOpenChange={setPasswordDialogOpen}>
                    <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                                <Lock className="h-5 w-5 text-amber-500" />
                                Reset User Password
                            </DialogTitle>
                            <DialogDescription>
                                Change the password for <strong>{selectedUser?.name}</strong> ({selectedUser?.email}).
                                This will log them out of all active sessions.
                            </DialogDescription>
                        </DialogHeader>

                        {/* User info summary */}
                        <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Name</span>
                                <span className="text-sm font-medium text-foreground">{selectedUser?.name}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Email</span>
                                <span className="text-sm font-medium text-foreground">{selectedUser?.email}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Role</span>
                                <Badge variant={selectedUser?.role === "ADMIN" ? "default" : "secondary"} className="flex items-center gap-1 w-fit">
                                    {selectedUser?.role === "ADMIN" ? <Shield className="h-3 w-3" /> : <User className="h-3 w-3" />}
                                    {selectedUser?.role}
                                </Badge>
                            </div>
                            {selectedUser?.client && (
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-muted-foreground">Linked Client</span>
                                    <span className="text-sm font-medium text-foreground">{selectedUser.client.name}</span>
                                </div>
                            )}
                        </div>

                        <form onSubmit={handlePasswordChange} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1.5">New Password *</label>
                                <div className="relative">
                                    <Input
                                        type={showNewPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={e => setNewPassword(e.target.value)}
                                        required
                                        placeholder="Min 8 characters"
                                        minLength={8}
                                        className="pr-10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1.5">Confirm Password *</label>
                                <div className="relative">
                                    <Input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={e => setConfirmPassword(e.target.value)}
                                        required
                                        placeholder="Re-enter the password"
                                        minLength={8}
                                        className={`pr-10 ${confirmPassword && newPassword !== confirmPassword ? "border-red-400 focus-visible:ring-red-400" : ""}`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                                {confirmPassword && newPassword !== confirmPassword && (
                                    <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                                )}
                            </div>

                            <div className="flex gap-3 pt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setPasswordDialogOpen(false)}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
                                    disabled={isChangingPassword || !newPassword || !confirmPassword || newPassword !== confirmPassword}
                                >
                                    {isChangingPassword ? (
                                        <>
                                            <span className="animate-spin mr-2">⏳</span>
                                            Resetting...
                                        </>
                                    ) : (
                                        <>
                                            <KeyRound className="h-4 w-4 mr-2" />
                                            Reset Password
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
        </AdminLayout>
    );
};

export default AdminUsers;
