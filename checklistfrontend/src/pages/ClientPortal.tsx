import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { getUserInfo } from "@/lib/api";

const ClientPortal = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user info exists (HttpOnly cookie handles actual auth)
    const userInfo = getUserInfo();

    if (userInfo) {
      // User has a session — redirect based on role
      if (userInfo.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/client-dashboard");
      }
    } else {
      // No session — go to login
      navigate("/client-login");
    }
  }, [navigate]);

  return (
    <Layout>
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted-foreground">Redirecting...</p>
        </div>
      </div>
    </Layout>
  );
};

export default ClientPortal;
