import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Scale, Lock, Shield, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import { API_BASE_URL, setUserInfo } from "@/lib/api";

const ClientLogin = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",   // Needed to accept HttpOnly Set-Cookie from server
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast({
          title: "Login Failed",
          description: data.message || "Invalid credentials. Please try again.",
          variant: "destructive",
        });
        return;
      }

      // Save user info for UI (tokens are in HttpOnly cookies — JS can't read them)
      setUserInfo(data.data.user);

      toast({
        title: "Login Successful",
        description: "Welcome back to your portal.",
      });

      // Redirect based on role
      if (data.data.user.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/client-dashboard");
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <section className="relative min-h-screen flex items-center overflow-hidden bg-background pt-20">
        {/* Subtle dot grid background */}
        <div className="absolute inset-0 dot-pattern opacity-40 dark:opacity-20" />

        {/* Soft gradient blobs */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent/8 rounded-full blur-[120px] pointer-events-none dark:bg-accent/5" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-md mx-auto w-full px-4 relative z-10">
          <div className="text-center mb-8 animate-fade-in-up" style={{ animationDelay: '0s' }}>
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-3xl mb-5 border border-accent/20">
              <Scale className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-2">Portal Login</h1>
            <p className="text-muted-foreground text-sm">
              Sign in to access your platform securely
            </p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <Card className="border-border shadow-xl bg-card">
              <CardHeader className="space-y-1 pb-6">
                <CardTitle className="text-xl text-center font-semibold tracking-tight text-foreground">Welcome back</CardTitle>
                <CardDescription className="text-center text-sm">
                  Enter your credentials to access your account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="Enter your email address"
                      className="bg-background border-border"
                    />
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium mb-2 text-foreground">
                      Password
                    </label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="bg-background border-border"
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <Popover>
                      <PopoverTrigger asChild>
                        <button type="button" className="text-accent hover:underline text-sm">
                          Forgot password?
                        </button>
                      </PopoverTrigger>
                      <PopoverContent className="w-80">
                        <p className="text-sm text-foreground">
                          Please email the team to get access to your account.
                        </p>
                      </PopoverContent>
                    </Popover>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-12 bg-accent hover:bg-accent/90 text-white font-semibold text-base rounded-xl transition-all shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-0.5 mt-4"
                    disabled={isLoading}
                  >
                    <Lock className="mr-2 h-4 w-4" />
                    {isLoading ? "Authenticating..." : "Sign In"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Trust indicators */}
          <div className="mt-6 flex items-center justify-center gap-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-accent" />
              <span className="text-xs text-muted-foreground">Secure Login</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              <span className="text-xs text-muted-foreground">Encrypted</span>
            </div>
          </div>

          <div className="mt-4 text-center animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/" className="text-sm text-muted-foreground hover:text-accent transition-colors">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ClientLogin;