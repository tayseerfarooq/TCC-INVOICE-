import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo-2.png";

const Footer = () => {
  return (
    <footer className="bg-primary dark:bg-slate-950 text-primary-foreground dark:text-slate-100 border-t dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Section */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src={logo}
                alt="The Checklist Co."
                className="h-10 w-auto object-contain brightness-0 invert transition-transform group-hover:scale-105"
                loading="lazy"
              />
              <span className="text-lg font-semibold tracking-tight whitespace-nowrap">
                The Checklist Co.
              </span>
            </Link>
            <p className="text-sm text-primary-foreground/70 dark:text-slate-400 leading-relaxed max-w-xs">
              Your compliance partner for every checklist. Simplifying regulations across India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-primary-foreground/90 dark:text-slate-200 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              <li><Link to="/" className="text-sm text-primary-foreground/70 dark:text-slate-400 hover:text-white dark:hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-sm text-primary-foreground/70 dark:text-slate-400 hover:text-white dark:hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-sm text-primary-foreground/70 dark:text-slate-400 hover:text-white dark:hover:text-white transition-colors">Practice Areas</Link></li>
              <li><Link to="/contact" className="text-sm text-primary-foreground/70 dark:text-slate-400 hover:text-white dark:hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Client Resources */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-primary-foreground/90 dark:text-slate-200 uppercase tracking-wider">
              Client Resources
            </h3>
            <ul className="space-y-2.5">
              <li><Link to="/client-login" className="text-sm text-primary-foreground/70 dark:text-slate-400 hover:text-white dark:hover:text-white transition-colors">Client Login</Link></li>
              <li><Link to="/client-portal" className="text-sm text-primary-foreground/70 dark:text-slate-400 hover:text-white dark:hover:text-white transition-colors">Client Portal</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold mb-4 text-primary-foreground/90 dark:text-slate-200 uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 text-accent" />
                <span className="text-sm text-primary-foreground/70 dark:text-slate-400">+91 70222 80402</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 text-accent" />
                <span className="text-sm text-primary-foreground/70 dark:text-slate-400">css@thechecklistco.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 text-accent" />
                <span className="text-sm text-primary-foreground/70 dark:text-slate-400">Bengaluru, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 dark:border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/50 dark:text-slate-500">
            © {new Date().getFullYear()} The Checklist Co. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-primary-foreground/50 dark:text-slate-500">
            <a href="#" className="hover:text-white dark:hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white dark:hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;