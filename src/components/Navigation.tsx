// import { Link, useLocation } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Menu, X, Scale, Moon, Sun } from "lucide-react";
// import { useState } from "react";
// import { useTheme } from "next-themes";

// const Navigation = () => {
//   const location = useLocation();
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const { theme, setTheme, resolvedTheme } = useTheme();

//   const navLinks = [
//     { path: "/", label: "Home" },
//     { path: "/about", label: "About Us" },
//     { path: "/services", label: "Practice Areas" },
//     { path: "/contact", label: "Contact" },
//   ];

//   const isActive = (path: string) => location.pathname === path;

//   return (
//     <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
//       <div className="container mx-auto px-4">
//         <div className="flex items-center justify-between h-20">
//           {/* Logo */}
//           {/* Logo */}
// <Link to="/" className="flex items-center space-x-2 group">
// <img
//   src={"/src/assets/logo.png"}
//   alt="The Checklist Co."
//   className="h-28 w-28 object-contain transition-transform group-hover:scale-105"
//   loading="lazy"
// />
//   <span className="text-xl font-bold text-primary">The Checklist Co.</span>
// </Link>


//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-3 md:space-x-6">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 to={link.path}
//                 className={`text-sm font-medium transition-colors hover:text-accent ${
//                   isActive(link.path) ? "text-accent" : "text-foreground"
//                 }`}
//               >
//                 {link.label}
//               </Link>
//             ))}

//             <button
//               className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted transition-colors"
//               aria-label="Toggle theme"
//               onClick={() => setTheme((resolvedTheme === "dark" ? "light" : "dark"))}
//             >
//               {resolvedTheme === "dark" ? (
//                 <Sun className="h-4 w-4" />
//               ) : (
//                 <Moon className="h-4 w-4" />
//               )}
//             </button>

//             <Link to="/client-portal">
//               <Button variant="outline" size="sm">
//                 Client Portal
//               </Button>
//             </Link>
//             {/* ✅ Correct (anchor link — goes directly to Django) */}
// <a
//   href="http://127.0.0.1:9000/admin/"
//   target="_blank"
//   rel="noopener noreferrer"
// >
//   <Button size="sm" className="bg-accent hover:bg-accent/90 text-primary">
//     Admin
//   </Button>
// </a>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="flex items-center gap-2 md:hidden">
//             <button
//               className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted transition-colors"
//               aria-label="Toggle theme"
//               onClick={() => setTheme((resolvedTheme === "dark" ? "light" : "dark"))}
//             >
//               {resolvedTheme === "dark" ? (
//                 <Sun className="h-4 w-4" />
//               ) : (
//                 <Moon className="h-4 w-4" />
//               )}
//             </button>
//             <button
//               className="p-2"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               aria-label="Toggle menu"
//             >
//               {isMenuOpen ? (
//                 <X className="h-6 w-6 text-primary" />
//               ) : (
//                 <Menu className="h-6 w-6 text-primary" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden py-4 space-y-4 border-t border-border">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 to={link.path}
//                 onClick={() => setIsMenuOpen(false)}
//                 className={`block text-sm font-medium transition-colors hover:text-accent ${
//                   isActive(link.path) ? "text-accent" : "text-foreground"
//                 }`}
//               >
//                 {link.label}
//               </Link>
//             ))}
//             <Link to="/client-portal" onClick={() => setIsMenuOpen(false)}>
//               <Button variant="outline" size="sm" className="w-full">
//                 Client Portal
//               </Button>
//             </Link>
//             <a
//   href="http://127.0.0.1:9000/admin/"
//   target="_blank"
//   rel="noopener noreferrer"
//   onClick={() => setIsMenuOpen(false)}
// >
//   <Button size="sm" className="w-full bg-accent hover:bg-accent/90 text-primary">
//     Admin
//   </Button>
// </a>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navigation;



import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";
import logo from "@/assets/logo-2.png";

const Navigation = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/services", label: "Practice Areas" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Fixed spacing */}
          <Link to="/" className="flex items-center space-x-2 group flex-shrink-0">
            <img
              src={logo}
              alt="The Checklist Co."
              className="h-28 w-28 object-contain transition-transform group-hover:scale-105"
              loading="lazy"
            />
            <span className="text-lg sm:text-xl font-bold text-primary whitespace-nowrap">
              The Checklist Co.
            </span>
          </Link>

          {/* Desktop Navigation - Better spacing and alignment */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 text-sm font-medium transition-colors hover:text-accent rounded-md ${
                  isActive(link.path) ? "text-accent" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted transition-colors ml-2"
              aria-label="Toggle theme"
              onClick={() => setTheme((resolvedTheme === "dark" ? "light" : "dark"))}
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <Link to="/client-portal" className="ml-2">
              <Button variant="outline" size="sm" className="whitespace-nowrap">
                Client Portal
              </Button>
            </Link>

            <a
              href="http://127.0.0.1:9000/admin/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-primary whitespace-nowrap">
                Admin
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted transition-colors"
              aria-label="Toggle theme"
              onClick={() => setTheme((resolvedTheme === "dark" ? "light" : "dark"))}
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-primary" />
              ) : (
                <Menu className="h-6 w-6 text-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation - Improved layout */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 space-y-3 border-t border-border">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 text-sm font-medium transition-colors hover:text-accent rounded-md ${
                  isActive(link.path) ? "text-accent bg-accent/10" : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 space-y-2">
              <Link to="/client-portal" onClick={() => setIsMenuOpen(false)} className="block">
                <Button variant="outline" size="sm" className="w-full">
                  Client Portal
                </Button>
              </Link>
              <a
                href="http://127.0.0.1:9000/admin/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="block"
              >
                <Button size="sm" className="w-full bg-accent hover:bg-accent/90 text-primary">
                  Admin
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;