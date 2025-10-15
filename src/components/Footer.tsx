// import { Link } from "react-router-dom";
// import { Scale, Phone, Mail, MapPin } from "lucide-react";

// const Footer = () => {
//   return (
//     <footer className="bg-muted text-foreground border-t border-border">
//       <div className="container mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           {/* Brand Section */}
//           <div className="space-y-4">
//             <div className="flex items-center space-x-2">
//               <div className="bg-accent p-2 rounded-lg">
//                 <Scale className="h-5 w-5 text-primary" />
//               </div>
//               <span className="text-lg font-bold">The Checklist Co.</span>
//             </div>
//             <p className="text-sm text-muted-foreground">
//               Your compliance partner for every checklist. We simplify regulations and ensure your business stays 100% compliant.
//             </p>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h3 className="text-sm font-semibold mb-4 text-accent">Quick Links</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link to="/" className="text-sm hover:text-accent transition-colors">
//                   Home
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/about" className="text-sm hover:text-accent transition-colors">
//                   About Us
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/services" className="text-sm hover:text-accent transition-colors">
//                   Practice Areas
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/contact" className="text-sm hover:text-accent transition-colors">
//                   Contact
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Client Resources */}
//           <div>
//             <h3 className="text-sm font-semibold mb-4 text-accent">Client Resources</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link to="/client-portal" className="text-sm hover:text-accent transition-colors">
//                   Client Portal
//                 </Link>
//               </li>
//               <li>
//               <a
//   href="http://127.0.0.1:9000/admin/"
//   className="text-sm hover:text-accent transition-colors"
//   target="_blank"
//   rel="noopener noreferrer"
// >
//   Admin Login
// </a>
//               </li>
//             </ul>
//           </div>

//           {/* Contact Info */}
//           <div>
//             <h3 className="text-sm font-semibold mb-4 text-accent">Contact Us</h3>
//             <ul className="space-y-3">
//               <li className="flex items-start space-x-2">
//                 <Phone className="h-4 w-4 mt-0.5 text-accent" />
//                 <span className="text-sm">+91 70222 80402</span>
//               </li>
//               <li className="flex items-start space-x-2">
//                 <Mail className="h-4 w-4 mt-0.5 text-accent" />
//                 <span className="text-sm">css@thechecklistco.in</span>
//               </li>
//               <li className="flex items-start space-x-2">
//                 <MapPin className="h-4 w-4 mt-0.5 text-accent" />
//                 <span className="text-sm">Bengaluru, India</span>
//               </li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t border-border mt-8 pt-8 text-center">
//           <p className="text-sm text-muted-foreground">
//             © {new Date().getFullYear()} The Checklist Co. All rights reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo-2.png";

const Footer = () => {
  return (
    <footer className="bg-muted text-foreground border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 group flex-shrink-0">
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
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your compliance partner for every checklist. We simplify regulations and ensure your business stays 100% compliant.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-accent">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-sm hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-sm hover:text-accent transition-colors">Practice Areas</Link></li>
              <li><Link to="/contact" className="text-sm hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Client Resources */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-accent">Client Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/client-portal" className="text-sm hover:text-accent transition-colors">Client Portal</Link></li>
              <li>
                <a
                  href="http://127.0.0.1:9000/admin/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-accent transition-colors"
                >
                  Admin Login
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-accent">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Phone className="h-4 w-4 mt-0.5 text-accent" />
                <span className="text-sm">+91 70222 80402</span>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="h-4 w-4 mt-0.5 text-accent" />
                <span className="text-sm">css@thechecklistco.in</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 text-accent" />
                <span className="text-sm">Bengaluru, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Border Section */}
        <div className="border-t border-border mt-10 pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} The CheckList Co. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;