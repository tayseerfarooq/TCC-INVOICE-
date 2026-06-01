import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Building2, FileText, Shield, TrendingUp,
  ArrowRight, CheckCircle2, Sparkles, Search, X,
  MessageCircle, ChevronRight, Phone,
} from "lucide-react";
import Layout from "@/components/Layout";

/* ─── WhatsApp helper ───────────────────────────────────────── */
const WA_NUMBER = "917760318250";
function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

/* ─── WhatsApp SVG icon ─────────────────────────────────────── */
function WAIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ─── Data types ────────────────────────────────────────────── */
interface SubCategory {
  name: string;
  items: string[];
}
interface ServiceCategory {
  id: string;
  category: string;
  icon: React.ElementType;
  accent: "blue" | "emerald" | "violet" | "orange";
  subCategories: SubCategory[];
}

/* ─── Service Catalog (from services.md) ────────────────────── */
const serviceCatalog: ServiceCategory[] = [
  {
    id: "biz-compliance",
    category: "Business Compliance Services",
    icon: Shield,
    accent: "blue",
    subCategories: [
      {
        name: "Regulatory Authorities Covered",
        items: [
          "FSSAI (Food Safety and Standards Authority of India)",
          "PCB (Pollution Control Board)",
          "CERC (Central Electricity Regulatory Commission)",
          "Fire and Safety Authorities",
          "Ministry of Labour and Employment",
          "CDSCO (Central Drugs Standard Control Organisation)",
          "APMC (Agricultural Produce Market Committee)",
          "RBI (Reserve Bank of India)",
          "Local Authorities & Municipal Bodies",
          "SEBI (Securities and Exchange Board of India)",
          "PESO (Petroleum and Explosives Safety Organisation)",
          "NHAI (National Highways Authority of India)",
          "PARIVESH",
          "MoEFCC",
          "IRDAI (Insurance Regulatory and Development Authority of India)",
        ],
      },
      {
        name: "Payroll Related Statutory Compliance",
        items: ["PF Remittance", "ESI Remittance", "LWF Remittance", "Gratuity Compliance"],
      },
      {
        name: "Returns & Registers",
        items: [
          "Wage Compliance", "Gratuity Compliance", "Bonus Compliance",
          "Sexual Harassment Compliance", "Central & State Labour Law Compliance",
        ],
      },
      {
        name: "Licenses & Registrations",
        items: [
          "Trade License", "Professional Tax Registration",
          "CLRA Registration", "Shops & Establishment Registration",
        ],
      },
      {
        name: "Advisory & Audit Support",
        items: [
          "Statutory Inspection Support", "Compliance Advisory", "POSH Compliance",
          "PF Audit", "ESI Audit", "LWF Audit", "Branch Compliance Audit",
        ],
      },
      {
        name: "HR Compliance Services",
        items: [
          "ESI Consultancy", "Labour Welfare Services", "EPF Consultancy",
          "Factory Act 1948 Compliance", "Contract Labour Act 1970 Compliance",
          "Compliance Audit Services", "Shop & Establishment Compliance",
          "Trade License Services", "Professional Tax Compliance",
        ],
      },
      {
        name: "Contract Lifecycle Management",
        items: [
          "Contract Request Management", "Contract Authoring",
          "Negotiation & Collaboration", "Review & Reporting",
          "Contract Execution", "Repository & Obligations Tracking",
          "Contract Renewals", "Amendments Tracking",
        ],
      },
    ],
  },
  {
    id: "license-permit",
    category: "License & Permit Services",
    icon: FileText,
    accent: "emerald",
    subCategories: [
      {
        name: "Pre-Construction Licenses",
        items: [
          "Change of Land Use (CLU)", "Demolishing Permission",
          "Building Sanction Plan Approval", "Boundary Wall Construction",
          "Environmental Clearance", "Borewell Permission",
          "Excavation & Land Filling Permission", "Irrigation NOC",
          "Airport Authority India NOC", "NHAI NOC", "Forest Land Permission",
          "Non-Forest Purpose Permission", "Road Access Permission",
          "Tree NOC", "Zoning Permission", "Ground Water Withdrawal Permission",
          "Inter-State Migrants Registration", "Municipal Water Connection",
          "Temporary Electricity Connection", "Pollution Consent to Establish",
          "Provisional NOC", "BOCW Registration", "Contract Labour License (CLRA)",
        ],
      },
      {
        name: "Operational Licenses",
        items: [
          "Trade License", "Shops & Establishment Registration",
          "Contract Labour License (CLRA)", "FSSAI License",
          "Drugs & Cosmetics License", "Insecticide License",
          "APMC License", "OSP License", "Sharing License",
          "Legal Metrology License", "LD-1 License", "IEC Code (Import Export Code)",
          "Carriage by Road License", "E-Waste Authorization",
          "Plastic Waste Authorization", "PESO Approval",
          "Municipal Health NOC", "Banner Display Permission",
          "Repackaging License", "Veterinary License",
          "Cold Storage License", "Organic Certificate", "Animal Feed NOC",
        ],
      },
      {
        name: "Post-Construction Licenses",
        items: [
          "Fire NOC", "Stability Certificate", "DG Set Installation Certificate",
          "Lift Connection Approval", "Consent to Operate – Water",
          "Consent to Operate – Air", "Electrical Inspectorate Certificate",
          "Occupancy Certificate", "Hazardous Waste Authorization",
        ],
      },
      {
        name: "Post Compliance Returns & Filings",
        items: [
          "FSSAI Returns & Filings", "APMC Returns & Filings",
          "DG Inspections & Filings", "Insecticide Returns & Filings",
          "Drugs & Cosmetics Returns & Filings", "PCB Returns & Filings",
          "E-Waste Returns", "Plastic Waste Returns",
          "Hazardous Waste Returns", "Bio-Medical Waste Returns",
          "Fire Compliance Filings",
        ],
      },
    ],
  },
  {
    id: "hr-labour",
    category: "Detailed HR & Labour Compliance",
    icon: TrendingUp,
    accent: "violet",
    subCategories: [
      {
        name: "Payroll Related Statutory Compliance",
        items: [
          "Regular PF Remittance", "PF Reconciliation",
          "ESIC Remittance", "LWF Remittance",
          "Statutory Gratuity Fund Reconciliation",
        ],
      },
      {
        name: "Returns & Registers",
        items: [
          "Professional Tax Returns", "Provident Fund Returns",
          "ESIC Returns", "Labour Welfare Fund Returns",
          "Minimum Wages Act Compliance", "Payment of Gratuity Act Compliance",
          "POSH Act Compliance", "Workmen Compensation Act Compliance",
          "Payment of Wages Act Compliance", "Payment of Bonus Act Compliance",
          "Shops & Establishment Act Compliance",
        ],
      },
      {
        name: "Licenses & Registrations",
        items: [
          "Shops & Establishment Registration", "Trade License",
          "Factory Act License", "CLRA License & Renewals",
          "Professional Tax Registration", "Labour Welfare Board Registration",
          "ESIC Registration", "TAN Registration",
          "CLRA Amendments", "EPFO Registration",
        ],
      },
      {
        name: "Government Audit Support",
        items: [
          "PF Audit", "ESIC Audit", "LWF Audit",
          "Statutory Returns Audit", "Branch Compliance Audit",
        ],
      },
      {
        name: "Legal Advisory",
        items: [
          "Statutory Inspection Handling", "Compliance Advisory",
          "Disciplinary Action Advisory", "POSH Compliance Support",
        ],
      },
      {
        name: "Compliance Gap Assessment",
        items: [
          "PF Audit (Last 3 Years)", "Compliance Review",
          "Challan Verification", "ECR Verification",
          "Receipt Verification", "Internal Compliance Gap Analysis",
          "Risk Assessment", "Compliance Corrections",
          "Monthly Compliance Monitoring", "UAN KYC Verification", "Filing Review",
        ],
      },
    ],
  },
  {
    id: "disciplinary",
    category: "Disciplinary Action & Compliance Rectification",
    icon: Building2,
    accent: "orange",
    subCategories: [
      {
        name: "Disciplinary Action Consulting",
        items: [
          "Investigation Support", "Policy Framework Review",
          "Disciplinary Action Guidance", "Case Management",
          "Domestic Enquiry Support", "Background Verification (BGV) Cases",
          "Yellow Badge Cases", "Red Badge Integrity Cases",
          "Internal Evidence Management", "TAT Closure Support",
          "Improvement Strategy Development", "Monthly Monitoring",
        ],
      },
      {
        name: "Compliance Gap Rectification",
        items: [
          "Branch Compliance Audits", "Registration Verification",
          "Register Creation & Maintenance", "Compliance Gap Identification",
          "New Registration Procurement", "License Renewal Support",
          "Monthly MIS Reporting",
        ],
      },
      {
        name: "Disciplinary Action Services",
        items: [
          "Background Check Report Scrutiny", "MIS Creation",
          "Investigations", "Show Cause Notices",
          "Warning Letters", "Termination Documentation",
          "Approvals & Executions", "Records Management",
        ],
      },
    ],
  },
];

/* ─── Accent color maps (matching site's design tokens) ──────── */
const accentStyles = {
  blue: {
    iconBg: "bg-blue-50 dark:bg-blue-950/40",
    iconText: "text-blue-600 dark:text-blue-400",
    border: "border-blue-200 dark:border-blue-800",
    pillHover: "hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-700 dark:hover:text-blue-300",
    dot: "bg-blue-400",
    badge: "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300",
    cardBorder: "border-blue-200/60 dark:border-blue-800/60 hover:border-blue-400/80 dark:hover:border-blue-600/80",
  },
  emerald: {
    iconBg: "bg-emerald-50 dark:bg-emerald-950/40",
    iconText: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-200 dark:border-emerald-800",
    pillHover: "hover:border-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 hover:text-emerald-700 dark:hover:text-emerald-300",
    dot: "bg-emerald-400",
    badge: "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300",
    cardBorder: "border-emerald-200/60 dark:border-emerald-800/60 hover:border-emerald-400/80 dark:hover:border-emerald-600/80",
  },
  violet: {
    iconBg: "bg-violet-50 dark:bg-violet-950/40",
    iconText: "text-violet-600 dark:text-violet-400",
    border: "border-violet-200 dark:border-violet-800",
    pillHover: "hover:border-violet-400 hover:bg-violet-50 dark:hover:bg-violet-950/40 hover:text-violet-700 dark:hover:text-violet-300",
    dot: "bg-violet-400",
    badge: "bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300",
    cardBorder: "border-violet-200/60 dark:border-violet-800/60 hover:border-violet-400/80 dark:hover:border-violet-600/80",
  },
  orange: {
    iconBg: "bg-orange-50 dark:bg-orange-950/40",
    iconText: "text-orange-600 dark:text-orange-400",
    border: "border-orange-200 dark:border-orange-800",
    pillHover: "hover:border-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/40 hover:text-orange-700 dark:hover:text-orange-300",
    dot: "bg-orange-400",
    badge: "bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300",
    cardBorder: "border-orange-200/60 dark:border-orange-800/60 hover:border-orange-400/80 dark:hover:border-orange-600/80",
  },
};

/* ─── Modal Component ───────────────────────────────────────── */
function ServiceModal({
  category,
  searchQuery,
  onClose,
}: {
  category: ServiceCategory;
  searchQuery: string;
  onClose: () => void;
}) {
  const colors = accentStyles[category.accent];

  const handleKey = useCallback(
    (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); },
    [onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  // Flatten all items for display
  const allItems = category.subCategories.flatMap((s) => s.items);
  const totalServices = allItems.length;

  // Highlighted item text
  function highlight(text: string) {
    if (!searchQuery) return text;
    const escaped = searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return text.replace(
      new RegExp(`(${escaped})`, "gi"),
      '<mark style="background:hsl(var(--accent)/0.2);color:hsl(var(--accent));border-radius:3px;padding:0 2px">$1</mark>'
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
      style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)" }}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-card border border-border rounded-3xl overflow-hidden shadow-2xl"
        style={{ animation: "fade-in-up 0.22s ease-out both" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`flex items-start justify-between gap-4 px-7 py-5 border-b border-border`}>
          <div className="flex items-center gap-4">
            <div className={`w-11 h-11 rounded-2xl ${colors.iconBg} flex items-center justify-center ${colors.iconText} shrink-0`}>
              <category.icon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-foreground leading-snug">{category.category}</h2>
              <p className={`text-xs mt-0.5 ${colors.iconText}`}>{totalServices} services available</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Sub-category sections — scrollable */}
        <div className="overflow-y-auto px-7 py-5 flex-1 space-y-6">
          {category.subCategories.map((sub, si) => (
            <div key={si}>
              <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${colors.iconText}`}>
                {sub.name}
              </p>
              <div className="flex flex-wrap gap-2">
                {sub.items.map((item) => (
                  <a
                    key={item}
                    href={waLink(`Hi The Checklist Co., I need help with: ${item}. Can we discuss this further?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Click to enquire on WhatsApp"
                    className={`inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border border-border bg-muted/40 text-foreground transition-all duration-150 ${colors.pillHover} group`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} shrink-0`} />
                    <span dangerouslySetInnerHTML={{ __html: highlight(item) }} />
                    <WAIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-green-500 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-7 py-4 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm text-muted-foreground">Interested? Let's talk directly.</p>
          <div className="flex gap-2.5 flex-wrap">
            <Link to="/contact">
              <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-muted/50 text-foreground text-sm font-medium hover:bg-muted transition-colors">
                <Phone className="h-4 w-4" />
                Contact Us
              </button>
            </Link>
            <a
              href={waLink(`Hi The Checklist Co., I'm interested in ${category.category}. Can we discuss further?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-500/10 border border-green-500/25 text-green-600 dark:text-green-400 text-sm font-medium hover:bg-green-500/20 transition-colors"
            >
              <WAIcon className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Catalogue Card ────────────────────────────────────────── */
function CatalogueCard({
  category,
  searchQuery,
  onClick,
}: {
  category: ServiceCategory;
  searchQuery: string;
  onClick: () => void;
}) {
  const colors = accentStyles[category.accent];
  const totalServices = category.subCategories.reduce((a, s) => a + s.items.length, 0);

  // Preview items: first 4 across sub-categories that match search (or just first 4)
  const previewItems: string[] = [];
  for (const sub of category.subCategories) {
    for (const item of sub.items) {
      if (previewItems.length >= 4) break;
      if (!searchQuery || item.toLowerCase().includes(searchQuery.toLowerCase())) {
        previewItems.push(item);
      }
    }
    if (previewItems.length >= 4) break;
  }

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-2xl border bg-card p-6 transition-all duration-200 group cursor-pointer hover:shadow-lg ${colors.cardBorder}`}
      style={{ animation: "fade-in-up 0.35s ease-out both" }}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl ${colors.iconBg} flex items-center justify-center ${colors.iconText} shrink-0 group-hover:scale-105 transition-transform duration-200`}>
            <category.icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground leading-snug">{category.category}</h3>
            <p className={`text-xs mt-0.5 ${colors.iconText}`}>{totalServices} services · {category.subCategories.length} areas</p>
          </div>
        </div>
        <ChevronRight className={`h-4 w-4 ${colors.iconText} opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 shrink-0 mt-1`} />
      </div>

      {/* Service pill previews */}
      {previewItems.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {previewItems.map((item) => (
            <span
              key={item}
              className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border border-border bg-muted/40 text-muted-foreground`}
            >
              <span className={`w-1 h-1 rounded-full ${colors.dot} shrink-0`} />
              {item}
            </span>
          ))}
          {totalServices > 4 && (
            <span className="text-xs px-2.5 py-1 rounded-full border border-border bg-muted/40 text-muted-foreground">
              +{totalServices - 4} more
            </span>
          )}
        </div>
      )}

      {/* Inline CTA row */}
      <div className="flex items-center gap-2 pt-3 border-t border-border/60">
        <span className="text-xs text-muted-foreground flex-1">Click to explore all services</span>
        <a
          href={waLink(`Hi The Checklist Co., I'm interested in ${category.category}. Can we discuss further?`)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 hover:bg-green-500/20 transition-colors"
        >
          <WAIcon className="w-3 h-3" />
          Enquire
        </a>
      </div>
    </button>
  );
}

/* ─── No Results ────────────────────────────────────────────── */
function NoResults({ query }: { query: string }) {
  return (
    <div
      className="flex flex-col items-center text-center py-20 px-6"
      style={{ animation: "fade-in-up 0.3s ease-out both" }}
    >
      <div className="w-14 h-14 rounded-2xl bg-muted border border-border flex items-center justify-center mb-5">
        <Search className="w-6 h-6 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">
        No results for <span className="text-accent">"{query}"</span>
      </h3>
      <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-8">
        We may still be able to help — reach out directly and we'll discuss your requirement.
      </p>
      <a
        href={waLink(`Hi The Checklist Co., I'm looking for help with: ${query}. Do you offer this service?`)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-sm font-medium hover:bg-green-500/20 transition-colors"
      >
        <WAIcon className="w-4 h-4" />
        Ask on WhatsApp
      </a>
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────────── */
const Services = () => {
  // Existing services kept for the "What We Offer" section
  const coreServices = [
    {
      icon: Building2,
      title: "Real Estate Services",
      description: "We assist businesses with real estate compliance and statutory obligations, ensuring smooth property transactions and operations.",
      details: [
        "Property registrations & stamp duty compliance",
        "Land use & zoning approvals",
        "Tax compliance on property transactions",
        "Labor law compliance for construction projects",
        "Advisory on leasing & licensing of commercial properties",
      ],
    },
    {
      icon: FileText,
      title: "Legal Services",
      description: "We provide comprehensive legal advisory, drafting, and contract management tailored to your business needs.",
      details: [
        "Rental & Leave and License Agreements",
        "Commercial Office Lease Agreements",
        "Commercial Shop Rental Agreements",
        "Non-Disclosure Agreements (NDAs)",
        "Customized contracts tailored to business needs",
        "Employment Agreements and Offer Letters",
        "Consultancy & Service Agreements",
      ],
    },
    {
      icon: Shield,
      title: "Compliance Services",
      description: "We manage regulatory and statutory compliance, ensuring your organization stays fully aligned with the law.",
      details: [
        "Establishment Compliance", "Payroll Compliance", "Factory Compliance",
        "Vendor Compliance", "EHS Compliance", "GST Compliance",
        "ITR Compliance", "Manufacturing Compliance",
      ],
    },
    {
      icon: TrendingUp,
      title: "Audit & Financial Services",
      description: "We provide financial oversight and assurance services to support your business's financial health and growth.",
      details: [
        "Company/LLP/Trust Registrations", "Online CA Services",
        "Financial Consultancy & Business Advisory",
        "Books of Accounts & Accounting Services",
        "Statutory & Internal Auditing",
        "Branch & Warehousing Compliance Audits",
        "Sales Tax",
      ],
    },
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | null>(null);

  const filteredCatalog = searchQuery.trim() === ""
    ? serviceCatalog
    : serviceCatalog.filter((cat) => {
        const q = searchQuery.toLowerCase();
        return (
          cat.category.toLowerCase().includes(q) ||
          cat.subCategories.some(
            (sub) =>
              sub.name.toLowerCase().includes(q) ||
              sub.items.some((item) => item.toLowerCase().includes(q))
          )
        );
      });

  const noResults = searchQuery.trim().length > 0 && filteredCatalog.length === 0;
  const totalServices = serviceCatalog.reduce(
    (acc, cat) => acc + cat.subCategories.reduce((a, s) => a + s.items.length, 0),
    0
  );

  return (
    <Layout>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-background pt-20">
        <div className="absolute inset-0 dot-pattern opacity-40 dark:opacity-20" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent/8 rounded-full blur-[120px] pointer-events-none dark:bg-accent/5" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="animate-fade-in-up" style={{ animationDelay: "0s" }}>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent bg-accent/10 border border-accent/20 rounded-full px-4 py-2">
                  <Sparkles className="h-4 w-4" />
                  Industry Expertise Across Sectors
                </span>
              </div>
              <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight">
                  Premium Legal
                  <span className="block">& Compliance</span>
                  <span className="block text-accent">Services.</span>
                </h1>
              </div>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                Comprehensive solutions to keep your business compliant and running smoothly. From registrations to audits, we handle it all.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                <Link to="/contact">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-semibold text-base h-14 px-10 rounded-xl shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto">
                    Get Started Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <a
                  href={waLink("Hi The Checklist Co., I'd like to discuss your services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 h-14 px-10 rounded-xl font-semibold text-base border border-green-500/30 text-green-600 dark:text-green-400 bg-green-500/5 hover:bg-green-500/15 transition-all duration-200 w-full sm:w-auto"
                >
                  <WAIcon className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="animate-slide-in-right relative" style={{ animationDelay: "0.2s" }}>
              <div className="relative">
                <div className="bg-card border border-border rounded-3xl p-10 shadow-xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center">
                      <Shield className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">4 Core Practice Areas</p>
                      <p className="text-sm text-muted-foreground">Covering every compliance need</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {serviceCatalog.map((cat, i) => {
                      const colors = accentStyles[cat.accent];
                      return (
                        <div key={i} className="bg-muted/50 dark:bg-muted/30 rounded-2xl p-4 flex items-center gap-4">
                          <div className={`w-10 h-10 ${colors.iconBg} rounded-xl flex items-center justify-center shrink-0`}>
                            <cat.icon className={`h-5 w-5 ${colors.iconText}`} />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground text-sm">{cat.category}</p>
                            <p className="text-xs text-muted-foreground">
                              {cat.subCategories.reduce((a, s) => a + s.items.length, 0)} services
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-5 py-4 shadow-lg flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{totalServices}+ Services</p>
                    <p className="text-xs text-muted-foreground">Across all practice areas</p>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE OFFER (core 4) ────────────────────────────── */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="section-tag text-sm font-semibold text-accent uppercase tracking-widest mb-3">Our Expertise</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">What We Offer</h2>
            <p className="text-muted-foreground mt-4 text-lg">Tailored solutions for every facet of your compliance journey.</p>
          </div>
          <div className="space-y-6">
            {coreServices.map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <div key={index} className="border border-border bg-card hover:border-accent/30 hover:shadow-lg transition-all duration-300 group rounded-xl">
                  <div className="p-8">
                    <div className="grid lg:grid-cols-[auto_1fr] gap-6">
                      <div className="bg-muted/60 dark:bg-muted/30 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                        <ServiceIcon className="h-8 w-8 text-muted-foreground group-hover:text-accent transition-colors" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-3 text-foreground">{service.title}</h3>
                        <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                        <div className="grid md:grid-cols-2 gap-3">
                          {service.details.map((detail, idx) => (
                            <div key={idx} className="flex items-start gap-2.5">
                              <CheckCircle2 className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                              <span className="text-sm text-foreground">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PRACTICE AREAS (searchable catalogue) ────────────── */}
      <section className="py-24 bg-muted/30 dark:bg-muted/10 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-block mb-4">
              <div className="bg-accent/10 border border-accent/20 rounded-full px-5 py-2">
                <span className="text-sm font-semibold text-accent flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Complete Service Catalog
                </span>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Practice Areas</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Browse all <strong className="text-foreground">{totalServices}+</strong> services across{" "}
              <strong className="text-foreground">{serviceCatalog.length}</strong> practice areas.
              Click any card to explore, or tap a service to enquire directly on WhatsApp.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <input
                id="service-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search a service — e.g. PF Audit, FSSAI, Trade License…"
                className="w-full h-13 pl-11 pr-10 py-3.5 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/60 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Clear"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            {searchQuery.trim() && !noResults && (
              <p className="mt-2 text-xs text-muted-foreground text-center">
                Found in <span className="text-foreground font-medium">{filteredCatalog.length}</span>{" "}
                {filteredCatalog.length === 1 ? "category" : "categories"}
              </p>
            )}
          </div>

          {/* Grid or No-results */}
          {noResults ? (
            <NoResults query={searchQuery} />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-5">
              {filteredCatalog.map((cat) => (
                <CatalogueCard
                  key={cat.id}
                  category={cat}
                  searchQuery={searchQuery}
                  onClick={() => setActiveCategory(cat)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── BOTTOM CTA ────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-slate-100 dark:bg-slate-950 relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 dot-pattern opacity-30 dark:opacity-5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight mb-4">
                Ready to Simplify Your Compliance?
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Let us handle your compliance needs so you can focus on what matters most—growing your business.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <Link to="/contact">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-semibold text-base h-14 px-10 rounded-xl shadow-lg shadow-accent/20 hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a
                href={waLink("Hi The Checklist Co., I'd like to get started with your compliance services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 h-14 px-10 rounded-xl font-semibold text-base bg-green-500/10 border border-green-500/25 text-green-600 dark:text-green-400 hover:bg-green-500/20 transition-all duration-200 w-full sm:w-auto"
              >
                <WAIcon className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── MODAL ─────────────────────────────────────────────── */}
      {activeCategory && (
        <ServiceModal
          category={activeCategory}
          searchQuery={searchQuery}
          onClose={() => setActiveCategory(null)}
        />
      )}
    </Layout>
  );
};

export default Services;