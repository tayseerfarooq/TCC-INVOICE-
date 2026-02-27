import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Circle, ArrowLeft, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ClientPortalLayout from "@/components/ClientPortalLayout";
import { Progress } from "@/components/ui/progress";
import { apiFetch, isLoggedIn } from "@/lib/api";

interface Milestone {
  id: string;
  title: string;
  description: string | null;
  isCompleted: boolean;
  isCurrent: boolean;
  completedAt: string | null;
  dueDate: string | null;
}

interface ServiceTimeline {
  service: {
    id: string;
    title: string;
    status: string;
    progress: number;
  };
  milestones: Milestone[];
}

const ClientTimeline = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [timeline, setTimeline] = useState<ServiceTimeline | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn() || !serviceId) {
      navigate("/client-dashboard");
      return;
    }
    fetchTimeline(serviceId);
  }, [serviceId, navigate]);

  const fetchTimeline = async (serviceId: string) => {
    try {
      const response = await apiFetch(`/services/${serviceId}/timeline`);

      if (response.ok) {
        const data = await response.json();
        setTimeline(data.data);
      } else {
        toast({
          title: "Error",
          description: "Failed to load timeline.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to connect to the server.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-100 text-green-800";
      case "IN_PROGRESS":
        return "bg-blue-100 text-blue-800";
      case "OPEN":
        return "bg-gray-100 text-gray-800";
      case "ON_HOLD":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatStatus = (status: string) => {
    return status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  };

  if (isLoading) {
    return (
      <ClientPortalLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading timeline...</p>
          </div>
        </div>
      </ClientPortalLayout>
    );
  }

  if (!timeline) {
    return (
      <ClientPortalLayout>
        <div className="text-center py-8">
          <h1 className="text-2xl font-bold text-primary mb-4">Service Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The requested service could not be found.
          </p>
          <Button onClick={() => navigate("/client-dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
      </ClientPortalLayout>
    );
  }

  return (
    <ClientPortalLayout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <div>
            <Button
              variant="outline"
              onClick={() => navigate("/client-dashboard")}
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
            <h1 className="text-3xl font-bold text-primary">{timeline.service.title}</h1>
            <div className="flex items-center space-x-4 mt-2">
              <Badge className={getStatusColor(timeline.service.status)}>
                {formatStatus(timeline.service.status)}
              </Badge>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <Card className="p-4 border border-border shadow-sm">
          <CardTitle className="text-sm mb-2">Overall Progress</CardTitle>
          <Progress value={timeline.service.progress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">
            {timeline.service.progress}% completed
          </p>
        </Card>

        {/* Timeline Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Service Timeline</span>
            </CardTitle>
          </CardHeader>

          <CardContent>
            <div className="relative border-l-2 border-blue-400 ml-6 space-y-8">
              {timeline.milestones.map((milestone) => (
                <div key={milestone.id} className="relative pl-6">
                  {/* Timeline Dot */}
                  <div
                    className={`absolute -left-[9px] top-2 w-4 h-4 rounded-full border-2 ${milestone.isCompleted
                        ? "bg-blue-500 border-blue-500"
                        : milestone.isCurrent
                          ? "bg-blue-300 border-blue-400"
                          : "bg-white border-gray-300"
                      }`}
                  ></div>

                  {/* Timeline Card */}
                  <div className="bg-card border border-border rounded-lg shadow-sm p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3
                          className={`font-semibold ${milestone.isCompleted
                              ? "text-green-600"
                              : milestone.isCurrent
                                ? "text-blue-600"
                                : "text-gray-700"
                            }`}
                        >
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {milestone.description}
                        </p>
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {milestone.completedAt
                          ? new Date(milestone.completedAt).toLocaleDateString()
                          : milestone.dueDate
                            ? new Date(milestone.dueDate).toLocaleDateString()
                            : ""}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </ClientPortalLayout>
  );
};

export default ClientTimeline;