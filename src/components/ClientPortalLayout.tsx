// import { ReactNode, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Scale, Menu, X, Home, Clock, FileText, CreditCard, LogOut, User } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";

// interface ClientPortalLayoutProps {
//   children: ReactNode;
// }

// const ClientPortalLayout = ({ children }: ClientPortalLayoutProps) => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const navItems = [
//     { path: "/client-dashboard", label: "Dashboard", icon: Home },
//     //{ path: "/client-timeline", label: "Timeline", icon: Clock },
//     { path: "/client-documents", label: "Documents", icon: FileText },
//     { path: "/client-billing", label: "Billing", icon: CreditCard },
//   ];

//   const handleLogout = () => {
//     localStorage.removeItem("client_token");
//     localStorage.removeItem("client_reference_id");
//     localStorage.removeItem("client_info");
//     toast({
//       title: "Logged out",
//       description: "You have been successfully logged out.",
//     });
//     navigate("/client-portal");
//   };

//   const clientInfo = JSON.parse(localStorage.getItem("client_info") || "{}");

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Navbar */}
//       <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
//         <div className="container mx-auto px-4">
//           <div className="flex items-center justify-between h-16">
//             {/* Logo */}
//             <Link to="/client-dashboard" className="flex items-center space-x-2 group">
//               <div className="bg-accent p-2 rounded-lg transition-transform group-hover:scale-105">
//                 <Scale className="h-5 w-5 text-primary" />
//               </div>
//               <span className="text-lg font-bold text-primary">The Checklist Co.</span>
//             </Link>

//             {/* Client Info & Logout */}
//             <div className="flex items-center space-x-4">
//               <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
//                 <User className="h-4 w-4" />
//                 <span>Welcome, {clientInfo.name || "Client"}</span>
//               </div>
//               <Button variant="outline" size="sm" onClick={handleLogout}>
//                 <LogOut className="h-4 w-4 mr-2" />
//                 Logout
//               </Button>
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               className="md:hidden p-2"
//               onClick={() => setSidebarOpen(!sidebarOpen)}
//               aria-label="Toggle menu"
//             >
//               {sidebarOpen ? (
//                 <X className="h-6 w-6 text-primary" />
//               ) : (
//                 <Menu className="h-6 w-6 text-primary" />
//               )}
//             </button>
//           </div>
//         </div>
//       </nav>

//       <div className="flex pt-16">
//         {/* Sidebar */}
//         <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-muted border-r border-border transform transition-transform duration-200 ease-in-out ${
//           sidebarOpen ? "translate-x-0" : "-translate-x-full"
//         } md:translate-x-0 md:static md:inset-0`}>
//           <div className="flex flex-col h-full pt-6">
//             <nav className="flex-1 px-4 space-y-2">
//               {navItems.map((item) => {
//                 const Icon = item.icon;
//                 const isActive = location.pathname === item.path;
//                 return (
//                   <Link
//                     key={item.path}
//                     to={item.path}
//                     onClick={() => setSidebarOpen(false)}
//                     className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
//                       isActive
//                         ? "bg-accent text-accent-foreground"
//                         : "text-muted-foreground hover:text-foreground hover:bg-accent/10"
//                     }`}
//                   >
//                     <Icon className="h-5 w-5" />
//                     <span>{item.label}</span>
//                   </Link>
//                 );
//               })}
//             </nav>
//           </div>
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1 md:ml-64">
//           <div className="p-6">
//             {children}
//           </div>
//         </main>
//       </div>

//       {/* Mobile Overlay */}
//       {sidebarOpen && (
//         <div
//           className="fixed inset-0 z-30 bg-black/50 md:hidden"
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}
//     </div>
//   );
// };

// export default ClientPortalLayout;


import { ReactNode, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Home, Clock, FileText, CreditCard, LogOut, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import logo from "@/assets/logo-2.png";

interface ClientPortalLayoutProps {
  children: ReactNode;
}

const ClientPortalLayout = ({ children }: ClientPortalLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { path: "/client-dashboard", label: "Dashboard", icon: Home },
    //{ path: "/client-timeline", label: "Timeline", icon: Clock },
    { path: "/client-documents", label: "Documents", icon: FileText },
    { path: "/client-billing", label: "Billing", icon: CreditCard },
  ];

  const handleLogout = () => {
    localStorage.removeItem("client_token");
    localStorage.removeItem("client_reference_id");
    localStorage.removeItem("client_info");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    navigate("/client-portal");
  };

  const clientInfo = JSON.parse(localStorage.getItem("client_info") || "{}");

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group flex-shrink-0">
              <img
                src={logo}
                alt="The Checklist Co."
                className="h-20 w-20 object-contain transition-transform group-hover:scale-105"
                loading="lazy"
              />
              <span className="text-lg sm:text-xl font-bold text-primary whitespace-nowrap">
                The CheckList Co.
              </span>
            </Link>

            {/* Client Info & Logout */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>Welcome, {clientInfo.name || "Client"}</span>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle menu"
              >
                {sidebarOpen ? (
                  <X className="h-6 w-6 text-primary" />
                ) : (
                  <Menu className="h-6 w-6 text-primary" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex pt-16">
        {/* Sidebar */}
        <aside className={`fixed top-16 bottom-0 left-0 z-40 w-64 bg-muted border-r border-border transform transition-transform duration-200 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}>
          <div className="flex flex-col h-full pt-6">
            <nav className="flex-1 px-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/10"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 md:ml-64">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default ClientPortalLayout;