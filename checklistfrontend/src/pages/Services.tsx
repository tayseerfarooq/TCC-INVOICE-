import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Building2, FileText, Shield, TrendingUp, ArrowRight, CheckCircle2, Sparkles, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";

const Services = () => {
  const services = [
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
        "Establishment Compliance",
        "Payroll Compliance",
        "Factory Compliance",
        "Vendor Compliance",
        "EHS Compliance",
        "GST Compliance",
        "ITR Compliance",
        "Manufacturing Compliance",
      ],
    },
    {
      icon: TrendingUp,
      title: "Audit & Financial Services",
      description: "We provide financial oversight and assurance services to support your business's financial health and growth.",
      details: [
        "Company/LLP/Trust Registrations",
        "Online CA Services",
        "Financial Consultancy & Business Advisory",
        "Books of Accounts & Accounting Services",
        "Statutory & Internal Auditing",
        "Branch & Warehousing Compliance Audits",
        "Sales Tax",
      ],
    },
  ];

  const sectors = [
    "Agriculture", "Automobiles", "Banking", "Consumer Durables", "E-commerce",
    "Education & Training", "Financial Services", "FMCG", "Gems & Jewellery",
    "Healthcare", "Insurance", "IT & ITES", "Manufacturing", "Media & Entertainment",
    "Pharmaceuticals", "Real Estate", "Retail", "Telecom", "Tourism & Hospitality",
  ];

  return (
    <Layout>
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-background pt-20">
        {/* Subtle dot grid background */}
        <div className="absolute inset-0 dot-pattern opacity-40 dark:opacity-20" />

        {/* Soft gradient blobs */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent/8 rounded-full blur-[120px] pointer-events-none dark:bg-accent/5" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text Content */}
            <div className="space-y-8">
              <div className="animate-fade-in-up" style={{ animationDelay: '0s' }}>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent bg-accent/10 border border-accent/20 rounded-full px-4 py-2">
                  <Sparkles className="h-4 w-4" />
                  Industry Expertise Across Sectors
                </span>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight">
                  Premium Legal
                  <span className="block">&amp; Compliance</span>
                  <span className="block text-accent">Services.</span>
                </h1>
              </div>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Comprehensive solutions to keep your business compliant and running smoothly. From registrations to audits, we handle it all.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <Link to="/contact">
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-white font-semibold text-base h-14 px-10 rounded-xl shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto"
                  >
                    Get Started Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-10 rounded-xl font-semibold text-base border-border text-foreground bg-transparent hover:bg-muted/60 hover:text-foreground active:bg-muted/80 transition-all duration-200 w-full sm:w-auto"
                  >
                    Learn About Us
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: Visual card */}
            <div className="animate-slide-in-right relative" style={{ animationDelay: '0.2s' }}>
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
                    {services.map((service, i) => {
                      const Icon = service.icon;
                      return (
                        <div key={i} className="bg-muted/50 dark:bg-muted/30 rounded-2xl p-4 flex items-center gap-4">
                          <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                            <Icon className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <p className="font-semibold text-foreground text-sm">{service.title}</p>
                            <p className="text-xs text-muted-foreground">{service.details.length} services</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-5 py-4 shadow-lg flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">50+ Departments</p>
                    <p className="text-xs text-muted-foreground">Across all sectors</p>
                  </div>
                </div>

                {/* Decorative accent circle */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== SERVICES GRID ===================== */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="section-tag text-sm font-semibold text-accent uppercase tracking-widest mb-3">Our Expertise</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">What We Offer</h2>
            <p className="text-muted-foreground mt-4 text-lg">Tailored solutions for every facet of your compliance journey.</p>
          </div>

          <div className="space-y-6">
            {services.map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <Card key={index} className="border-border bg-card hover:border-accent/30 hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-8">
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
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== SECTORS WE SERVE ===================== */}
      <section className="py-24 bg-muted/30 dark:bg-muted/10 border-y border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-block mb-4">
              <div className="bg-accent/10 border border-accent/20 rounded-full px-5 py-2">
                <span className="text-sm font-semibold text-accent flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Industry Expertise Across Sectors
                </span>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Sectors We Serve</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Specialized compliance solutions tailored to each sector's unique requirements
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {sectors.map((sector, index) => (
              <Card key={index} className="border-border bg-card hover:border-accent/30 transition-all hover:shadow-md group cursor-pointer">
                <CardContent className="py-5 text-center">
                  <h3 className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">{sector}</h3>
                </CardContent>
              </Card>
            ))}
            <Card className="border-accent/30 bg-accent/5 hover:shadow-md transition-all group cursor-pointer">
              <CardContent className="py-5 text-center">
                <h3 className="text-sm font-semibold text-accent">And More...</h3>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ===================== CTA SECTION ===================== */}
      <section className="py-24 md:py-32 bg-slate-100 dark:bg-slate-950 relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 dot-pattern opacity-30 dark:opacity-5" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
            Ready to Simplify Your Compliance?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto">
            Let us handle your compliance needs so you can focus on what matters most—growing your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link to="/contact">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-semibold text-base h-14 px-12 rounded-xl shadow-lg shadow-accent/20 hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto"
              >
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button
                size="lg"
                className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold text-base h-14 px-12 rounded-xl transition-all duration-200 w-full sm:w-auto"
              >
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;