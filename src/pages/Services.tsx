// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Link } from "react-router-dom";
// import {
//   Building2,
//   FileText,
//   Shield,
//   TrendingUp,
//   ArrowRight,
//   CheckCircle2,
// } from "lucide-react";
// import Layout from "@/components/Layout";
// import PageHero from "@/components/PageHero";

// const Services = () => {
//   const services = [
//     {
//       icon: Building2,
//       title: "Real Estate Services",
//       description: "We assist businesses with real estate compliance and statutory obligations, ensuring smooth property transactions and operations.",
//       details: [
//         "Property registrations & stamp duty compliance",
//         "Land use & zoning approvals",
//         "Tax compliance on property transactions",
//         "Labor law compliance for construction projects",
//         "Advisory on leasing & licensing of commercial properties",
//       ],
//     },
//     {
//       icon: FileText,
//       title: "Legal Services",
//       description: "We provide comprehensive legal advisory, drafting, and contract management tailored to your business needs.",
//       details: [
//         "Rental & Leave and License Agreements",
//         "Commercial Office Lease Agreements",
//         "Commercial Shop Rental Agreements",
//         "Non-Disclosure Agreements (NDAs)",
//         "Customized contracts tailored to business needs",
//         "Employment Agreements and Offer Letters",
//         "Consultancy & Service Agreements",
//       ],
//     },
//     {
//       icon: Shield,
//       title: "Compliance Services",
//       description: "We manage regulatory and statutory compliance, ensuring your organization stays fully aligned with the law.",
//       details: [
//         "Establishment Compliance",
//         "Payroll Compliance",
//         "Factory Compliance",
//         "Vendor Compliance",
//         "EHS Compliance",
//         "GST Compliance",
//         "ITR Compliance",
//         "Manufacturing Compliance",
//       ],
//     },
//     {
//       icon: TrendingUp,
//       title: "Audit & Financial Services",
//       description: "We provide financial oversight and assurance services to support your business's financial health and growth.",
//       details: [
//         "Company/LLP/Trust Registrations",
//         "Online CA Services",
//         "Financial Consultancy & Business Advisory",
//         "Books of Accounts & Accounting Services",
//         "Statutory & Internal Auditing",
//         "Branch & Warehousing Compliance Audits",
//         "Sales Tax",
//       ],
//     },
//   ];

//   return (
//     <Layout>
//       <PageHero
//         title="Our Services"
//         subtitle="Comprehensive services to keep your business compliant and running smoothly"
//         imageUrl="/placeholder.svg"
//         kicker="Services"
//         toneStartHsl="221 44% 12%"
//         toneEndHsl="221 30% 22%"
//       />

//       {/* Services Grid */}
//       <section className="py-16 px-4">
//         <div className="container mx-auto">
//           <div className="space-y-12">
//             {services.map((service, index) => (
//               <Card key={index} className="border-border hover:border-accent transition-all duration-300 hover:shadow-xl">
//                 <CardContent className="pt-8">
//                   <div className="grid lg:grid-cols-[auto_1fr] gap-6">
//                     <div className="bg-accent/10 w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0">
//                       <service.icon className="h-8 w-8 text-accent" />
//                     </div>
//                     <div>
//                       <h3 className="text-3xl font-semibold mb-4 text-primary">{service.title}</h3>
//                       <p className="text-muted-foreground mb-6 text-lg">{service.description}</p>
//                       <div className="grid md:grid-cols-2 gap-3">
//                         {service.details.map((detail, idx) => (
//                           <div key={idx} className="flex items-start space-x-3">
//                             <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
//                             <span className="text-sm text-foreground">{detail}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Our Services */}
//       <section className="py-20 px-4 bg-muted">
//         <div className="container mx-auto max-w-4xl">
//           <h2 className="text-4xl font-bold text-primary mb-8 text-center">Why Choose Our Services?</h2>
//           <div className="space-y-6">
//             {[
//               "Custom checklists based on your business structure, industry, and goals",
//               "End-to-end support from registration to annual filings",
//               "Proactive approach built around your business needs",
//               "Complete ownership and long-term growth support",
//               "Industry-specific solutions that prevent issues before they arise",
//               "Transparent, cost-effective, and deadline-driven services",
//             ].map((item, index) => (
//               <div key={index} className="flex items-start space-x-4">
//                 <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
//                 <p className="text-lg text-foreground">{item}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 px-4">
//         <div className="container mx-auto max-w-4xl text-center">
//           <h2 className="text-4xl font-bold text-primary mb-6">Ready to Simplify Your Compliance?</h2>
//           <p className="text-xl text-muted-foreground mb-8">
//             Let us handle your compliance needs so you can focus on growing your business.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link to="/contact">
//               <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold">
//                 Get Started Today
//                 <ArrowRight className="ml-2 h-5 w-5" />
//               </Button>
//             </Link>
//             <Link to="/about">
//               <Button size="lg" variant="outline" className="font-semibold">
//                 Learn More About Us
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default Services;

//////////////////////////////////////////////////////////////////////////////////////////////

// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import {
//   Building2,
//   FileText,
//   Shield,
//   TrendingUp,
//   ArrowRight,
//   CheckCircle2,
//   Sparkles,
//   Target,
// } from "lucide-react";
// import Layout from "@/components/Layout";

// const Services = () => {
//   const services = [
//     {
//       icon: Building2,
//       title: "Real Estate Services",
//       description: "We assist businesses with real estate compliance and statutory obligations, ensuring smooth property transactions and operations.",
//       details: [
//         "Property registrations & stamp duty compliance",
//         "Land use & zoning approvals",
//         "Tax compliance on property transactions",
//         "Labor law compliance for construction projects",
//         "Advisory on leasing & licensing of commercial properties",
//       ],
//     },
//     {
//       icon: FileText,
//       title: "Legal Services",
//       description: "We provide comprehensive legal advisory, drafting, and contract management tailored to your business needs.",
//       details: [
//         "Rental & Leave and License Agreements",
//         "Commercial Office Lease Agreements",
//         "Commercial Shop Rental Agreements",
//         "Non-Disclosure Agreements (NDAs)",
//         "Customized contracts tailored to business needs",
//         "Employment Agreements and Offer Letters",
//         "Consultancy & Service Agreements",
//       ],
//     },
//     {
//       icon: Shield,
//       title: "Compliance Services",
//       description: "We manage regulatory and statutory compliance, ensuring your organization stays fully aligned with the law.",
//       details: [
//         "Establishment Compliance",
//         "Payroll Compliance",
//         "Factory Compliance",
//         "Vendor Compliance",
//         "EHS Compliance",
//         "GST Compliance",
//         "ITR Compliance",
//         "Manufacturing Compliance",
//       ],
//     },
//     {
//       icon: TrendingUp,
//       title: "Audit & Financial Services",
//       description: "We provide financial oversight and assurance services to support your business's financial health and growth.",
//       details: [
//         "Company/LLP/Trust Registrations",
//         "Online CA Services",
//         "Financial Consultancy & Business Advisory",
//         "Books of Accounts & Accounting Services",
//         "Statutory & Internal Auditing",
//         "Branch & Warehousing Compliance Audits",
//         "Sales Tax",
//       ],
//     },
//   ];

//   const whyChoose = [
//     "Custom checklists based on your business structure and industry goals",
//     "End-to-end support from registration to annual filings",
//     "Proactive approach built around your unique needs",
//     "Complete ownership and long-term growth support",
//     "Industry-specific solutions preventing issues before they arise",
//     "Transparent, cost-effective, and deadline-driven delivery",
//   ];

//   const sectors = [
//     "Agriculture",
//     "Automobiles",
//     "Banking",
//     "Consumer Durables",
//     "E-commerce",
//     "Education & Training",
//     "Financial Services",
//     "FMCG",
//     "Gems & Jewellery",
//     "Healthcare",
//     "Insurance",
//     "IT & ITES",
//     "Manufacturing",
//     "Media & Entertainment",
//     "Pharmaceuticals",
//     "Real Estate",
//     "Retail",
//     "Telecom",
//     "Tourism & Hospitality",
//   ];

//   return (
//     <Layout>
//       {/* Hero Section */}
//       <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-gradient-to-br from-background via-muted/30 to-accent/10">
//         <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50" />
//         <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-accent/20 opacity-30 blur-3xl" />
//         <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent/20 opacity-30 blur-3xl" />
        
//         <div className="container mx-auto max-w-5xl relative z-10">
//           <div className="text-center mb-8">
//             <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">Our Services</h1>
//             <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
//               Comprehensive solutions to keep your business compliant and running smoothly
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Services Grid */}
//       <section className="py-20 px-4 bg-background">
//         <div className="container mx-auto">
//           <div className="space-y-12">
//             {services.map((service, index) => (
//               <Card key={index} className="border-border hover:border-accent transition-all duration-300 hover:shadow-xl group">
//                 <CardContent className="pt-10 pb-10">
//                   <div className="grid lg:grid-cols-[auto_1fr] gap-8">
//                     <div className="bg-accent/10 w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
//                       <service.icon className="h-10 w-10 text-accent" />
//                     </div>
//                     <div>
//                       <h3 className="text-3xl font-bold mb-4 text-primary">{service.title}</h3>
//                       <p className="text-muted-foreground mb-8 text-lg leading-relaxed">{service.description}</p>
//                       <div className="grid md:grid-cols-2 gap-4">
//                         {service.details.map((detail, idx) => (
//                           <div key={idx} className="flex items-start space-x-3 bg-muted/30 p-3 rounded-lg hover:bg-muted/50 transition-colors">
//                             <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
//                             <span className="text-sm text-foreground font-medium">{detail}</span>
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why Choose Section */}
//       <section className="py-20 px-4 bg-gradient-to-br from-accent/5 via-muted/30 to-accent/10">
//         <div className="container mx-auto max-w-5xl">
//           <div className="text-center mb-12">
//             <div className="inline-block mb-4">
//               <div className="bg-accent/20 border border-accent/40 rounded-full px-6 py-2 backdrop-blur-sm">
//                 <span className="text-sm font-semibold text-accent flex items-center gap-2">
//                   <Target className="h-4 w-4" />
//                   Your Trusted Compliance Partner
//                 </span>
//               </div>
//             </div>
//             <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Why Choose Our Services?</h2>
//             <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
//               Experience the difference of working with dedicated professionals who prioritize your success
//             </p>
//           </div>
          
//           <div className="grid md:grid-cols-2 gap-6 mb-16">
//             {whyChoose.map((item, index) => (
//               <Card key={index} className="border-accent/20 bg-background/80 backdrop-blur-sm hover:shadow-lg transition-all hover:scale-105">
//                 <CardContent className="pt-6 pb-6">
//                   <div className="flex items-start space-x-4">
//                     <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
//                       <CheckCircle2 className="h-6 w-6 text-accent" />
//                     </div>
//                     <p className="text-foreground font-medium pt-2 leading-relaxed">{item}</p>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Sectors We Serve */}
//       <section className="py-20 px-4 bg-background">
//         <div className="container mx-auto max-w-6xl">
//           <div className="text-center mb-16">
//             <div className="inline-block mb-4">
//               <div className="bg-accent/10 border border-accent/30 rounded-full px-6 py-2">
//                 <span className="text-sm font-semibold text-accent flex items-center gap-2">
//                   <Sparkles className="h-4 w-4" />
//                   Industry Expertise Across Sectors
//                 </span>
//               </div>
//             </div>
//             <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Sectors We Serve</h2>
//             <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
//               Our expertise spans across diverse industries, delivering specialized compliance solutions tailored to each sector's unique requirements
//             </p>
//           </div>

//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//             {sectors.map((sector, index) => (
//               <Card key={index} className="border-border hover:border-accent transition-all duration-300 hover:shadow-lg group cursor-pointer">
//                 <CardContent className="pt-6 pb-6 text-center">
//                   <div className="bg-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors">
//                     <CheckCircle2 className="h-6 w-6 text-accent" />
//                   </div>
//                   <h3 className="text-sm font-semibold text-primary">{sector}</h3>
//                 </CardContent>
//               </Card>
//             ))}
//             <Card className="border-accent/40 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-lg transition-all duration-300 group cursor-pointer">
//               <CardContent className="pt-6 pb-6 text-center">
//                 <div className="bg-accent/20 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/30 transition-colors">
//                   <Sparkles className="h-6 w-6 text-accent" />
//                 </div>
//                 <h3 className="text-sm font-bold text-accent">And More...</h3>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-background via-accent/5 to-background">
//         <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50" />
//         <div className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full bg-accent/20 opacity-20 blur-3xl" />
//         <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent/20 opacity-20 blur-3xl" />
        
//         <div className="container mx-auto max-w-4xl text-center relative z-10">
//           <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Ready to Simplify Your Compliance?</h2>
//           <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
//             Let us handle your compliance needs so you can focus on what matters most—growing your business
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <a href="/contact">
//               <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105">
//                 Get Started Today
//                 <ArrowRight className="ml-2 h-5 w-5" />
//               </Button>
//             </a>
//             <a href="/about">
//               <Button size="lg" variant="outline" className="font-semibold border-2 hover:border-accent hover:text-accent transition-all">
//                 Learn More About Us
//               </Button>
//             </a>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default Services;






import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, FileText, Shield, TrendingUp, ArrowRight, Sparkles } from "lucide-react";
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
    "Agriculture",
    "Automobiles",
    "Banking",
    "Consumer Durables",
    "E-commerce",
    "Education & Training",
    "Financial Services",
    "FMCG",
    "Gems & Jewellery",
    "Healthcare",
    "Insurance",
    "IT & ITES",
    "Manufacturing",
    "Media & Entertainment",
    "Pharmaceuticals",
    "Real Estate",
    "Retail",
    "Telecom",
    "Tourism & Hospitality",
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-gradient-to-br from-background via-muted/30 to-accent/10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50" />
        <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-accent/20 opacity-30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent/20 opacity-30 blur-3xl" />
        
        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive solutions to keep your business compliant and running smoothly
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <div className="space-y-12">
            {services.map((service, index) => (
              <Card key={index} className="border-border hover:border-accent transition-all duration-300 hover:shadow-xl group">
                <CardContent className="pt-10 pb-10">
                  <div className="grid lg:grid-cols-[auto_1fr] gap-8">
                    <div className="bg-accent/10 w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <service.icon className="h-10 w-10 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold mb-4 text-primary">{service.title}</h3>
                      <p className="text-muted-foreground mb-8 text-lg leading-relaxed">{service.description}</p>
                      <div className="grid md:grid-cols-2 gap-4">
                        {service.details.map((detail, idx) => (
                          <div key={idx} className="bg-muted/30 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                            <span className="text-sm text-foreground font-medium">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors We Serve */}
      <section className="py-20 px-4 bg-gradient-to-br from-accent/5 via-muted/30 to-accent/10">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <div className="bg-accent/10 border border-accent/30 rounded-full px-6 py-2">
                <span className="text-sm font-semibold text-accent flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Industry Expertise Across Sectors
                </span>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Sectors We Serve</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our expertise spans across diverse industries, delivering specialized compliance solutions tailored to each sector's unique requirements
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {sectors.map((sector, index) => (
              <Card key={index} className="border-border hover:border-accent transition-all duration-300 hover:shadow-lg group cursor-pointer bg-background/80 backdrop-blur-sm">
                <CardContent className="pt-6 pb-6 text-center">
                  <h3 className="text-sm font-semibold text-primary group-hover:text-accent transition-colors">{sector}</h3>
                </CardContent>
              </Card>
            ))}
            <Card className="border-accent/40 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-lg transition-all duration-300 group cursor-pointer">
              <CardContent className="pt-6 pb-6 text-center">
                <h3 className="text-sm font-bold text-accent">And More...</h3>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50" />
        <div className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full bg-accent/20 opacity-20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent/20 opacity-20 blur-3xl" />
        
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Ready to Simplify Your Compliance?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Let us handle your compliance needs so you can focus on what matters most—growing your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="/about">
              <Button size="lg" variant="outline" className="font-semibold border-2 hover:border-accent hover:text-accent transition-all">
                Learn More About Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;