// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
//   CardDescription,
// } from "@/components/ui/card";
// import { Scale, Lock } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { useToast } from "@/hooks/use-toast";
// import Layout from "@/components/Layout";

// const ClientLogin = () => {
//   const { toast } = useToast();
//   const navigate = useNavigate();

//   const [refId, setRefId] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const res = await fetch("http://127.0.0.1:9000/api/client/login/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ reference_id: refId, password }),
//       });

//       const data = await res.json();
//       console.log("LOGIN RESPONSE:", data);


//       if (!res.ok) {
//         toast({
//           title: "Login Failed",
//           description: data.message || "Invalid credentials. Please try again.",
//           variant: "destructive",
//         });
//         return;
//       }

//       // ✅ Save login info
//       localStorage.setItem("client_reference_id", data.client.reference_id);
// localStorage.setItem("client_token", data.token || "");
// localStorage.setItem("client_info", JSON.stringify(data.client));

//       toast({
//         title: "Login Successful",
//         description: "Welcome back to your client portal.",
//       });

//       // ✅ Redirect
//       navigate("/client-dashboard");
//     } catch (err) {
//       toast({
//         title: "Error",
//         description: "Something went wrong. Please try again later.",
//         variant: "destructive",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <Layout>
//       <section className="pt-32 pb-20 px-4">
//         <div className="container mx-auto max-w-md">
//           <div className="text-center mb-8">
//             <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
//               <Scale className="h-8 w-8 text-primary" />
//             </div>
//             <h1 className="text-4xl font-bold text-primary mb-2">Client Portal</h1>
//             <p className="text-muted-foreground">
//               Access your compliance documents and case information securely
//             </p>
//           </div>

//           <Card className="border-border">
//             <CardHeader>
//               <CardTitle className="text-center">Client Login</CardTitle>
//               <CardDescription className="text-center">
//                 Enter your reference ID and password to access your account
//               </CardDescription>
//             </CardHeader>
//             <CardContent>
//               <form onSubmit={handleLogin} className="space-y-4">
//                 <div>
//                   <label
//                     htmlFor="reference_id"
//                     className="block text-sm font-medium mb-2 text-foreground"
//                   >
//                     Reference ID
//                   </label>
//                   <Input
//                     id="reference_id"
//                     value={refId}
//                     onChange={(e) => setRefId(e.target.value)}
//                     required
//                     placeholder="Enter your reference ID"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="password"
//                     className="block text-sm font-medium mb-2 text-foreground"
//                   >
//                     Password
//                   </label>
//                   <Input
//                     id="password"
//                     type="password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                     placeholder="••••••••"
//                   />
//                 </div>

//                 <div className="flex items-center justify-between text-sm">
//                   <a href="#" className="text-accent hover:underline">
//                     Forgot password?
//                   </a>
//                 </div>

//                 <Button
//                   type="submit"
//                   className="w-full bg-accent hover:bg-accent/90 text-primary font-semibold"
//                   disabled={isLoading}
//                 >
//                   <Lock className="mr-2 h-4 w-4" />
//                   {isLoading ? "Signing In..." : "Sign In"}
//                 </Button>
//               </form>

//               <div className="mt-6 text-center text-sm text-muted-foreground">
//                 <p>
//                   By accessing the client portal, you agree to our{" "}
//                   <a href="#" className="text-accent hover:underline">
//                     Terms of Service
//                   </a>
//                 </p>
//               </div>
//             </CardContent>
//           </Card>

//           <div className="mt-6 text-center">
//             <Link to="/" className="text-sm text-muted-foreground hover:text-accent">
//               ← Back to Home
//             </Link>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default ClientLogin;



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
import { Scale, Lock } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import { API_BASE_URL, setTokens, setUserInfo } from "@/lib/api";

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

      // Save JWT tokens and user info
      setTokens(data.data.accessToken, data.data.refreshToken);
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
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
              <Scale className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-primary mb-2">Portal Login</h1>
            <p className="text-muted-foreground">
              Sign in to access your platform securely
            </p>
          </div>

          <Card className="border-border/50 shadow-xl bg-card/50 backdrop-blur-sm">
            <CardHeader className="space-y-1 pb-6">
              <CardTitle className="text-2xl text-center font-semibold tracking-tight">Welcome back</CardTitle>
              <CardDescription className="text-center text-sm">
                Enter your credentials to access your account
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2 text-foreground"
                  >
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium mb-2 text-foreground"
                  >
                    Password
                  </label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button type="button" className="text-accent hover:underline">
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
                  className="w-full h-11 bg-accent hover:bg-accent/90 text-primary font-medium text-base rounded-lg transition-all shadow-sm hover:shadow-md mt-6"
                  disabled={isLoading}
                >
                  <Lock className="mr-2 h-4 w-4" />
                  {isLoading ? "Authenticating..." : "Sign In"}
                </Button>
              </form>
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

export default ClientLogin;