import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";

const Admin = () => {
  const { toast } = useToast();
  const [loginData, setLoginData] = useState({ username: "", password: "" });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // This will be connected to Django backend admin authentication
    toast({
      title: "Admin Login",
      description: "Authenticating admin credentials...",
    });
  };

  return (
    <Layout>
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
              <Shield className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Admin Portal</h1>
            <p className="text-muted-foreground">
              Secure access for The Checklist Co. staff only
            </p>
          </div>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-center">Staff Login</CardTitle>
              <CardDescription className="text-center">
                Sign in with your admin credentials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                action="http://127.0.0.1:9000/admin/login/"
                method="POST"
                className="space-y-4"
              >
                <div>
                  <label htmlFor="username" className="block text-sm font-medium mb-2 text-foreground">
                    Username
                  </label>
                  <Input
                    id="username"
                    name="username" // ✅ required for Django
                    required
                    placeholder="admin"
                    autoComplete="username"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium mb-2 text-foreground">
                    Password
                  </label>
                  <Input
                    id="password"
                    name="password" // ✅ required for Django
                    type="password"
                    required
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  <Lock className="mr-2 h-4 w-4" />
                  Sign In to Admin
                </Button>
              </form>

              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  This is a restricted area. All access attempts are logged and monitored.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 text-center">
            <Link to="/" className="text-sm text-muted-foreground hover:text-accent">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Admin;
