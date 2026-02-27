import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, FolderOpen, Download, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/AdminLayout";
import { apiFetch } from "@/lib/api";

interface Document {
    id: string;
    title: string;
    fileName: string;
    mimeType: string;
    fileSizeBytes: number;
    uploadedAt: string;
    client: { name: string; referenceId: string } | null;
    service: { title: string } | null;
}

interface ClientOption { id: string; name: string; referenceId: string; }
interface ServiceOption { id: string; title: string; clientId: string; }

const AdminDocuments = () => {
    const { toast } = useToast();
    const [documents, setDocuments] = useState<Document[]>([]);
    const [clients, setClients] = useState<ClientOption[]>([]);
    const [services, setServices] = useState<ServiceOption[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [uploadForm, setUploadForm] = useState({ clientId: "", serviceId: "", title: "" });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        setIsLoading(true);
        const [docsRes, cliRes, srvRes] = await Promise.all([
            apiFetch("/documents"),
            apiFetch("/clients"),
            apiFetch("/services"),
        ]);
        if (docsRes.ok) { const d = await docsRes.json(); setDocuments(d.data || []); }
        if (cliRes.ok) { const d = await cliRes.json(); setClients(d.data.map((c: any) => ({ id: c.id, name: c.name, referenceId: c.referenceId }))); }
        if (srvRes.ok) { const d = await srvRes.json(); setServices(d.data.map((s: any) => ({ id: s.id, title: s.title, clientId: s.clientId }))); }
        setIsLoading(false);
    };

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) return;
        setUploading(true);

        const formData = new FormData();
        formData.append("file", selectedFile);
        formData.append("title", uploadForm.title || selectedFile.name);
        formData.append("clientId", uploadForm.clientId);
        if (uploadForm.serviceId) formData.append("serviceId", uploadForm.serviceId);

        const res = await apiFetch("/documents/upload", { method: "POST", body: formData });
        setUploading(false);

        if (res.ok) {
            toast({ title: "Document Uploaded" });
            setDialogOpen(false);
            setSelectedFile(null);
            setUploadForm({ clientId: "", serviceId: "", title: "" });
            loadData();
        } else {
            const d = await res.json();
            toast({ title: "Upload Failed", description: d.message, variant: "destructive" });
        }
    };

    const handleDownload = async (docId: string, fileName: string) => {
        const res = await apiFetch(`/documents/${docId}/download`);
        if (res.ok) {
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url; a.download = fileName; a.click();
            URL.revokeObjectURL(url);
        }
    };

    const handleDelete = async (doc: Document) => {
        if (!confirm(`Delete "${doc.title}"?`)) return;
        const res = await apiFetch(`/documents/${doc.id}`, { method: "DELETE" });
        if (res.ok) { toast({ title: "Document Deleted" }); loadData(); }
    };

    const formatSize = (bytes: number) => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    };

    const filteredServices = services.filter(s => !uploadForm.clientId || s.clientId === uploadForm.clientId);

    return (
        <AdminLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><FolderOpen className="h-6 w-6" /> Document Management</h1>
                        <p className="text-muted-foreground text-sm mt-1">{documents.length} documents</p>
                    </div>
                    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                        <DialogTrigger asChild><Button><Upload className="h-4 w-4 mr-2" /> Upload Document</Button></DialogTrigger>
                        <DialogContent>
                            <DialogHeader><DialogTitle>Upload Document</DialogTitle></DialogHeader>
                            <form onSubmit={handleUpload} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Client *</label>
                                    <Select value={uploadForm.clientId} onValueChange={v => setUploadForm({ ...uploadForm, clientId: v, serviceId: "" })}>
                                        <SelectTrigger><SelectValue placeholder="Select client" /></SelectTrigger>
                                        <SelectContent>
                                            {clients.map(c => (<SelectItem key={c.id} value={c.id}>{c.name} ({c.referenceId})</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Service (Optional)</label>
                                    <Select value={uploadForm.serviceId} onValueChange={v => setUploadForm({ ...uploadForm, serviceId: v })}>
                                        <SelectTrigger><SelectValue placeholder="Select service" /></SelectTrigger>
                                        <SelectContent>
                                            {filteredServices.map(s => (<SelectItem key={s.id} value={s.id}>{s.title}</SelectItem>))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Title</label>
                                    <Input value={uploadForm.title} onChange={e => setUploadForm({ ...uploadForm, title: e.target.value })} placeholder="Document title" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">File *</label>
                                    <Input type="file" ref={fileInputRef} onChange={e => setSelectedFile(e.target.files?.[0] || null)} required
                                        accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip" />
                                    <p className="text-xs text-muted-foreground mt-1">Max 25MB. PDF, DOC, XLS, Images, ZIP</p>
                                </div>
                                <Button type="submit" className="w-full" disabled={uploading}>
                                    {uploading ? "Uploading..." : "Upload Document"}
                                </Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <Card>
                    <CardContent className="pt-6">
                        {isLoading ? (
                            <p className="text-center text-muted-foreground py-8">Loading documents...</p>
                        ) : documents.length === 0 ? (
                            <p className="text-center text-muted-foreground py-8">No documents yet.</p>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Client</TableHead>
                                        <TableHead>Service</TableHead>
                                        <TableHead>Size</TableHead>
                                        <TableHead>Uploaded</TableHead>
                                        <TableHead>Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {documents.map((doc) => (
                                        <TableRow key={doc.id}>
                                            <TableCell className="font-medium">{doc.title}</TableCell>
                                            <TableCell>{doc.client?.name || "—"}</TableCell>
                                            <TableCell>{doc.service?.title || "—"}</TableCell>
                                            <TableCell>{formatSize(doc.fileSizeBytes)}</TableCell>
                                            <TableCell>{new Date(doc.uploadedAt).toLocaleDateString()}</TableCell>
                                            <TableCell>
                                                <div className="flex gap-1">
                                                    <Button variant="ghost" size="sm" onClick={() => handleDownload(doc.id, doc.fileName)}>
                                                        <Download className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="sm" onClick={() => handleDelete(doc)}>
                                                        <Trash2 className="h-4 w-4 text-red-500" />
                                                    </Button>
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

export default AdminDocuments;
