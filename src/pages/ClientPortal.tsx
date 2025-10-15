import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";

const ClientPortal = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem("client_token");
    const referenceId = localStorage.getItem("client_reference_id");
    
    if (token && referenceId) {
      // User is already logged in, redirect to dashboard
      navigate("/client-dashboard");
    } else {
      // User is not logged in, redirect to login page
      navigate("/client-login");
    }
  }, [navigate]);

  return (
    <Layout>
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Redirecting to client portal...</p>
        </div>
      </div>
    </Layout>
  );
};

export default ClientPortal;
