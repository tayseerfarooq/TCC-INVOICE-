import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, FileText, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import ClientPortalLayout from "@/components/ClientPortalLayout";

interface Milestone {
  id: number;
  title: string;
  completed: boolean;
  current: boolean;
}

interface Service {
  id: number;
  title: string;
  status: "Open" | "In Progress" | "Completed";
  progress: number;
  milestones: Milestone[];
}

const ClientDashboardNew = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [clientInfo, setClientInfo] = useState<{ name?: string; reference_id?: string }>({});

  useEffect(() => {
    const referenceId = localStorage.getItem("client_reference_id");   // ✅ match login
    const token = localStorage.getItem("client_token");       // ✅ match login

    if (!referenceId || !token) {
      navigate("/client-login");
      return;
    }

    // Load client info if saved
    const storedClientInfo = localStorage.getItem("client_info");
    if (storedClientInfo) {
      setClientInfo(JSON.parse(storedClientInfo));
    } else {
      // fallback: use reference id only
      setClientInfo({ name: "Client", reference_id: referenceId });
    }

    // Fetch services from backend
    fetchServices(referenceId, token);
  }, [navigate]);

  const fetchServices = async (referenceId: string, token: string) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:9000/api/client/${referenceId}/services/`,
        {
          headers: {
            "X-Client-Token": token,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setServices(data.services || []);
      } else {
        toast({
          title: "Error",
          description: "Failed to load services. Please try again.",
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "Open":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // const handleServiceClick = (serviceId: number) => {
  //   navigate(`/client-timeline/${serviceId}`);
  // };
    const handleServiceClick = (serviceId: number) => {
    // Save service ID (optional but good for sidebar reference)
    localStorage.setItem("selected_service_id", serviceId.toString());
  
    // Navigate to the timeline route dynamically
    navigate(`/client-timeline/${serviceId}`);
  };
  if (isLoading) {
    return (
      <ClientPortalLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your services...</p>
          </div>
        </div>
      </ClientPortalLayout>
    );
  }

  return (
    <ClientPortalLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-lg p-6 border border-accent/20">
          <h1 className="text-3xl font-bold text-primary mb-2">
            Welcome back, {clientInfo.name || "Client"}!
          </h1>
          <p className="text-muted-foreground">
            Here's an overview of your compliance services and their current status.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6">
          <h2 className="text-2xl font-semibold text-primary">Your Services</h2>

          {services.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    No Services Found
                  </h3>
                  <p className="text-muted-foreground">
                    You don't have any active services yet. Contact us to get started.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <Card
                  key={service.id}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => handleServiceClick(service.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                      <Badge className={getStatusColor(service.status)}>
                        {service.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Progress Bar */}
                      <div>
                        <div className="flex justify-between text-sm text-muted-foreground mb-2">
                          <span>Progress</span>
                          <span>{service.progress}%</span>
                        </div>
                        <Progress value={service.progress} className="h-2" />
                      </div>

                      {/* Milestones Preview */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-primary">
                          Milestones
                        </h4>
                        <div className="space-y-1">
                          {service.milestones.slice(0, 3).map((milestone) => (
                            <div
                              key={milestone.id}
                              className="flex items-center space-x-2 text-sm"
                            >
                              {milestone.completed ? (
                                <CheckCircle2 className="h-4 w-4 text-green-600" />
                              ) : milestone.current ? (
                                <Clock className="h-4 w-4 text-blue-600" />
                              ) : (
                                <div className="h-4 w-4 rounded-full border-2 border-gray-300" />
                              )}
                              <span
                                className={
                                  milestone.completed
                                    ? "text-green-600"
                                    : milestone.current
                                    ? "text-blue-600"
                                    : "text-muted-foreground"
                                }
                              >
                                {milestone.title}
                              </span>
                            </div>
                          ))}
                          {service.milestones.length > 3 && (
                            <p className="text-xs text-muted-foreground">
                              +{service.milestones.length - 3} more milestones
                            </p>
                          )}
                        </div>
                      </div>

                      <Button
  variant="outline"
  size="sm"
  className="w-full"
  onClick={(e) => {
    e.stopPropagation(); // prevent triggering card click
    handleServiceClick(service.id);
  }}
>
  View Details
  <ArrowRight className="ml-2 h-4 w-4" />
</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </ClientPortalLayout>
  );
};

export default ClientDashboardNew;