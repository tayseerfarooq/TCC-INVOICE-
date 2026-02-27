import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Briefcase, CheckCircle2, Clock, Circle, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/AdminLayout";
import { apiFetch } from "@/lib/api";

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
    description: string | null;
    status: string;
    progress: number;
    client: { id: string; name: string; referenceId: string };
    tasks: TimelineTask[];
    createdAt: string;
}

interface ClientOption { id: string; name: string; referenceId: string; }

const AdminServices = () => {
    const { toast } = useToast();
    const [services, setServices] = useState<Service[]>([]);
    const [clients, setClients] = useState<ClientOption[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [serviceDialogOpen, setServiceDialogOpen] = useState(false);
    const [taskDialogOpen, setTaskDialogOpen] = useState(false);
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [serviceForm, setServiceForm] = useState({ clientId: "", title: "", description: "", status: "OPEN" });
    const [taskForm, setTaskForm] = useState({ title: "", sortOrder: 0 });

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        setIsLoading(true);
        const [servRes, cliRes] = await Promise.all([apiFetch("/services"), apiFetch("/clients")]);
        if (servRes.ok) { const d = await servRes.json(); setServices(d.data || []); }
        if (cliRes.ok) { const d = await cliRes.json(); setClients(d.data.map((c: any) => ({ id: c.id, name: c.name, referenceId: c.referenceId }))); }
        setIsLoading(false);
    };

    const handleCreateService = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await apiFetch("/services", { method: "POST", body: JSON.stringify(serviceForm) });
        if (res.ok) {
            toast({ title: "Service Created" });
            setServiceDialogOpen(false);
            setServiceForm({ clientId: "", title: "", description: "", status: "OPEN" });
            loadData();
        } else {
            const d = await res.json();
            toast({ title: "Error", description: d.message, variant: "destructive" });
        }
    };

    const handleUpdateStatus = async (serviceId: string, status: string) => {
        const res = await apiFetch(`/services/${serviceId}`, { method: "PATCH", body: JSON.stringify({ status }) });
        if (res.ok) { toast({ title: "Status Updated" }); loadData(); }
    };

    const handleDeleteService = async (service: Service) => {
        if (!confirm(`Delete service "${service.title}"?`)) return;
        const res = await apiFetch(`/services/${service.id}`, { method: "DELETE" });
        if (res.ok) { toast({ title: "Service Deleted" }); loadData(); }
    };

    const openTaskDialog = (service: Service) => {
        setSelectedService(service);
        setTaskForm({ title: "", sortOrder: service.tasks.length + 1 });
        setTaskDialogOpen(true);
    };

    const handleAddTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedService) return;
        const res = await apiFetch(`/services/${selectedService.id}/timeline`, { method: "POST", body: JSON.stringify(taskForm) });
        if (res.ok) {
            toast({ title: "Task Added" });
            setTaskDialogOpen(false);
            loadData();
        }
    };

    const handleToggleTask = async (serviceId: string, task: TimelineTask) => {
        const res = await apiFetch(`/services/${serviceId}/timeline/${task.id}`, {
            method: "PATCH",
            body: JSON.stringify({ isCompleted: !task.isCompleted, isCurrent: false }),
        });
        if (res.ok) { loadData(); }
    };

    const handleDeleteTask = async (serviceId: string, taskId: string) => {
        const res = await apiFetch(`/services/${serviceId}/timeline/${taskId}`, { method: "DELETE" });
        if (res.ok) { loadData(); }
    };

    const statusColors: Record<string, string> = {
        OPEN: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
        IN_PROGRESS: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300",
        COMPLETED: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300",
        ON_HOLD: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300",
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Briefcase className="h-6 w-6" /> Service Management</h1>
                        <p className="text-muted-foreground text-sm mt-1">{services.length} services</p>
                    </div>
                    <Dialog open={serviceDialogOpen} onOpenChange={setServiceDialogOpen}>
                        <DialogTrigger asChild><Button><Plus className="h-4 w-4 mr-2" /> Create Service</Button></DialogTrigger>
                        <DialogContent>
                            <DialogHeader><DialogTitle>Create New Service</DialogTitle></DialogHeader>
                            <form onSubmit={handleCreateService} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Client *</label>
                                    <Select value={serviceForm.clientId} onValueChange={v => setServiceForm({ ...serviceForm, clientId: v })}>
                                        <SelectTrigger><SelectValue placeholder="Select client" /></SelectTrigger>
                                        <SelectContent>
                                            {clients.map(c => (<SelectItem key={c.id} value={c.id}>{c.name} ({c.referenceId})</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Title *</label>
                                    <Input value={serviceForm.title} onChange={e => setServiceForm({ ...serviceForm, title: e.target.value })} required placeholder="Company Registration" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Description</label>
                                    <Input value={serviceForm.description} onChange={e => setServiceForm({ ...serviceForm, description: e.target.value })} placeholder="Service description" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Status</label>
                                    <Select value={serviceForm.status} onValueChange={v => setServiceForm({ ...serviceForm, status: v })}>
                                        <SelectTrigger><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="OPEN">Open</SelectItem>
                                            <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                                            <SelectItem value="COMPLETED">Completed</SelectItem>
                                            <SelectItem value="ON_HOLD">On Hold</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <Button type="submit" className="w-full">Create Service</Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                {/* Task Add Dialog */}
                <Dialog open={taskDialogOpen} onOpenChange={setTaskDialogOpen}>
                    <DialogContent>
                        <DialogHeader><DialogTitle>Add Timeline Task to "{selectedService?.title}"</DialogTitle></DialogHeader>
                        <form onSubmit={handleAddTask} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Task Title *</label>
                                <Input value={taskForm.title} onChange={e => setTaskForm({ ...taskForm, title: e.target.value })} required placeholder="Document Collection" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Sort Order</label>
                                <Input type="number" value={taskForm.sortOrder} onChange={e => setTaskForm({ ...taskForm, sortOrder: parseInt(e.target.value) })} />
                            </div>
                            <Button type="submit" className="w-full">Add Task</Button>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* Services List */}
                {isLoading ? (
                    <p className="text-center text-muted-foreground py-8">Loading services...</p>
                ) : services.length === 0 ? (
                    <Card><CardContent className="py-8 text-center text-muted-foreground">No services yet. Create your first service.</CardContent></Card>
                ) : (
                    services.map(service => (
                        <Card key={service.id} className="overflow-hidden">
                            <CardContent className="pt-5">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h3 className="text-lg font-semibold">{service.title}</h3>
                                        <p className="text-sm text-muted-foreground">Client: {service.client.name} ({service.client.referenceId})</p>
                                        {service.description && <p className="text-sm text-muted-foreground mt-1">{service.description}</p>}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge className={statusColors[service.status] || ""}>
                                            {service.status.replace(/_/g, " ")}
                                        </Badge>
                                        <span className="text-sm font-medium">{service.progress}%</span>
                                        <Select value={service.status} onValueChange={v => handleUpdateStatus(service.id, v)}>
                                            <SelectTrigger className="w-32 h-8 text-xs"><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="OPEN">Open</SelectItem>
                                                <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                                                <SelectItem value="COMPLETED">Completed</SelectItem>
                                                <SelectItem value="ON_HOLD">On Hold</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Button variant="ghost" size="sm" onClick={() => handleDeleteService(service)}>
                                            <Trash2 className="h-4 w-4 text-red-500" />
                                        </Button>
                                    </div>
                                </div>

                                {/* Timeline Tasks */}
                                <div className="border rounded-lg p-3 bg-muted/30">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="text-sm font-semibold">Timeline Tasks ({service.tasks.length})</h4>
                                        <Button variant="outline" size="sm" onClick={() => openTaskDialog(service)}>
                                            <Plus className="h-3 w-3 mr-1" /> Add Task
                                        </Button>
                                    </div>
                                    {service.tasks.length === 0 ? (
                                        <p className="text-xs text-muted-foreground">No tasks yet.</p>
                                    ) : (
                                        <div className="space-y-1">
                                            {service.tasks.map(task => (
                                                <div key={task.id} className="flex items-center justify-between py-1.5 px-2 rounded hover:bg-muted/50">
                                                    <div className="flex items-center gap-2">
                                                        <button onClick={() => handleToggleTask(service.id, task)} className="focus:outline-none">
                                                            {task.isCompleted ? (
                                                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                                                            ) : task.isCurrent ? (
                                                                <Clock className="h-4 w-4 text-blue-600" />
                                                            ) : (
                                                                <Circle className="h-4 w-4 text-gray-400" />
                                                            )}
                                                        </button>
                                                        <span className={`text-sm ${task.isCompleted ? "line-through text-muted-foreground" : ""}`}>
                                                            {task.title}
                                                        </span>
                                                        {task.completedAt && (
                                                            <span className="text-xs text-green-600">
                                                                ✓ {new Date(task.completedAt).toLocaleDateString()}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => handleDeleteTask(service.id, task.id)}>
                                                        <Trash2 className="h-3 w-3 text-red-400" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminServices;
