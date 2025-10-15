// import { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { CheckCircle2, Clock, Circle, ArrowLeft, Calendar } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import ClientPortalLayout from "@/components/ClientPortalLayout";

// interface Milestone {
//   id: number;
//   title: string;
//   description: string;
//   completed: boolean;
//   current: boolean;
//   completed_date?: string;
//   estimated_date?: string;
// }

// interface Service {
//   id: number;
//   title: string;
//   status: string;
//   milestones: Milestone[];
// }

// const ClientTimeline = () => {
//   const { serviceId } = useParams();
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const [service, setService] = useState<Service | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const referenceId = localStorage.getItem("client_reference_id");
//     if (!referenceId || !serviceId) {
//       navigate("/client-dashboard");
//       return;
//     }

//     fetchTimeline(referenceId, serviceId);
//   }, [serviceId, navigate]);

//   const fetchTimeline = async (referenceId: string, serviceId: string) => {
//     try {
//       const response = await fetch(`/api/client/${referenceId}/services/${serviceId}/timeline/`);
//       if (response.ok) {
//         const data = await response.json();
//         setService(data.service);
//       } else {
//         toast({
//           title: "Error",
//           description: "Failed to load timeline. Please try again.",
//           variant: "destructive",
//         });
//       }
//     } catch (error) {
//       toast({
//         title: "Error",
//         description: "Unable to connect to server. Please try again later.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "Completed":
//         return "bg-green-100 text-green-800";
//       case "In Progress":
//         return "bg-blue-100 text-blue-800";
//       case "Open":
//         return "bg-gray-100 text-gray-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   if (isLoading) {
//     return (
//       <ClientPortalLayout>
//         <div className="flex items-center justify-center h-64">
//           <div className="text-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
//             <p className="text-muted-foreground">Loading timeline...</p>
//           </div>
//         </div>
//       </ClientPortalLayout>
//     );
//   }

//   if (!service) {
//     return (
//       <ClientPortalLayout>
//         <div className="text-center py-8">
//           <h1 className="text-2xl font-bold text-primary mb-4">Service Not Found</h1>
//           <p className="text-muted-foreground mb-6">The requested service could not be found.</p>
//           <Button onClick={() => navigate("/client-dashboard")}>
//             <ArrowLeft className="mr-2 h-4 w-4" />
//             Back to Dashboard
//           </Button>
//         </div>
//       </ClientPortalLayout>
//     );
//   }

//   return (
//     <ClientPortalLayout>
//       <div className="space-y-6">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <Button 
//               variant="outline" 
//               onClick={() => navigate("/client-dashboard")}
//               className="mb-4"
//             >
//               <ArrowLeft className="mr-2 h-4 w-4" />
//               Back to Dashboard
//             </Button>
//             <h1 className="text-3xl font-bold text-primary">{service.title}</h1>
//             <div className="flex items-center space-x-4 mt-2">
//               <Badge className={getStatusColor(service.status)}>
//                 {service.status}
//               </Badge>
//             </div>
//           </div>
//         </div>

//         {/* Timeline */}
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center space-x-2">
//               <Calendar className="h-5 w-5" />
//               <span>Service Timeline</span>
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-6">
//               {service.milestones.map((milestone, index) => (
//                 <div key={milestone.id} className="flex items-start space-x-4">
//                   {/* Timeline Icon */}
//                   <div className="flex-shrink-0">
//                     {milestone.completed ? (
//                       <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
//                         <CheckCircle2 className="h-5 w-5 text-green-600" />
//                       </div>
//                     ) : milestone.current ? (
//                       <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
//                         <Clock className="h-5 w-5 text-blue-600" />
//                       </div>
//                     ) : (
//                       <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
//                         <Circle className="h-5 w-5 text-gray-400" />
//                       </div>
//                     )}
//                   </div>

//                   {/* Timeline Content */}
//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-center justify-between">
//                       <h3 className={`text-lg font-semibold ${
//                         milestone.completed ? "text-green-600" : 
//                         milestone.current ? "text-blue-600" : "text-muted-foreground"
//                       }`}>
//                         {milestone.title}
//                       </h3>
//                       {milestone.completed && milestone.completed_date && (
//                         <span className="text-sm text-green-600 font-medium">
//                           Completed {formatDate(milestone.completed_date)}
//                         </span>
//                       )}
//                       {milestone.current && milestone.estimated_date && (
//                         <span className="text-sm text-blue-600 font-medium">
//                           Due {formatDate(milestone.estimated_date)}
//                         </span>
//                       )}
//                     </div>
//                     <p className="text-muted-foreground mt-1">{milestone.description}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </ClientPortalLayout>
//   );
// };

// export default ClientTimeline;


import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Circle, ArrowLeft, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ClientPortalLayout from "@/components/ClientPortalLayout";
import { Progress } from "@/components/ui/progress";

interface Milestone {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  current: boolean;
  completed_date?: string;
  estimated_date?: string;
}

interface Service {
  id: number;
  title: string;
  status: string;
  progress: number;
  milestones: Milestone[];
}

const ClientTimeline = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [service, setService] = useState<Service | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const referenceId = localStorage.getItem("client_reference_id");

useEffect(() => {
  if (!referenceId || !serviceId) {
    navigate("/client-dashboard");
    return;
  }
  fetchTimeline(referenceId, serviceId);
}, [serviceId, referenceId, navigate]);
  const fetchTimeline = async (referenceId: string, serviceId: string) => {
    console.log("📘 Reference ID:", referenceId);
    console.log("📗 Service ID:", serviceId);
    console.log("📙 Token:", localStorage.getItem("client_token"));
    try {
      const token = localStorage.getItem("client_token");
  
      const response = await fetch(
        `http://127.0.0.1:9000/api/client/${referenceId}/services/${serviceId}/timeline/`,
        {
          method: "GET",
          headers: {
            "X-Client-Token": token || "",
            "Content-Type": "application/json",
          },
        }
      );
  
      if (response.ok) {
        const data = await response.json();
        setService(data.service);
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

  if (!service) {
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
            <h1 className="text-3xl font-bold text-primary">{service.title}</h1>
            <div className="flex items-center space-x-4 mt-2">
              <Badge className={getStatusColor(service.status)}>
                {service.status}
              </Badge>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <Card className="p-4 border border-border shadow-sm">
          <CardTitle className="text-sm mb-2">Overall Progress</CardTitle>
          <Progress value={service.progress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1">
            {service.progress}% completed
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
              {service.milestones.map((milestone, index) => (
                <div key={milestone.id} className="relative pl-6">
                  {/* Timeline Dot */}
                  <div
                    className={`absolute -left-[9px] top-2 w-4 h-4 rounded-full border-2 ${
                      milestone.completed
                        ? "bg-blue-500 border-blue-500"
                        : milestone.current
                        ? "bg-blue-300 border-blue-400"
                        : "bg-white border-gray-300"
                    }`}
                  ></div>

                  {/* Timeline Card */}
                  <div className="bg-card border border-border rounded-lg shadow-sm p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3
                          className={`font-semibold ${
                            milestone.completed
                              ? "text-green-600"
                              : milestone.current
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
                        {milestone.completed_date
                          ? new Date(milestone.completed_date).toLocaleString()
                          : milestone.estimated_date
                          ? new Date(milestone.estimated_date).toLocaleString()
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