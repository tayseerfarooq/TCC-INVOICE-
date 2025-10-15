import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileText, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ClientPortalLayout from "@/components/ClientPortalLayout";

interface Document {
  id: number;
  name: string;
  category: string;
  uploaded_date: string;
  file_size: string;
  file_url: string;
}

const ClientDocuments = () => {
  const { toast } = useToast();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const referenceId = localStorage.getItem("client_ref");
    const token = localStorage.getItem("client_token");

    if (!referenceId || !token) {
      toast({
        title: "Unauthorized",
        description: "Please login again to access your documents.",
        variant: "destructive",
      });
      window.location.href = "/client-login";
      return;
    }

    fetchDocuments(referenceId, token);
  }, []);

  const fetchDocuments = async (referenceId: string, token: string) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:9000/api/client/${referenceId}/documents/`,
        {
          headers: {
            "X-Client-Token": token,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setDocuments(data.documents || []);
      } else {
        toast({
          title: "Error",
          description: "Failed to load documents. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to connect to server. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ClientPortalLayout>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Your Documents</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p className="text-muted-foreground">Loading documents...</p>
            ) : documents.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No documents available.</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Uploaded</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell>{doc.name}</TableCell>
                      <TableCell>{doc.category || "-"}</TableCell>
                      <TableCell>{new Date(doc.uploaded_date).toLocaleDateString()}</TableCell>
                      <TableCell>{doc.file_size}</TableCell>
                      <TableCell>
                        <a
                          href={doc.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-blue-600 hover:underline"
                        >
                          <Download className="h-4 w-4 mr-1" /> Download
                        </a>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </ClientPortalLayout>
  );
};

export default ClientDocuments;