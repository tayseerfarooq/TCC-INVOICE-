import { Card, CardContent } from "@/components/ui/card";
import { Target, CheckCircle2, TrendingUp, FileCheck, Bell, Search, UserCheck, Activity, BarChart3, Shield, CheckSquare, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const About = () => {
  const whyBetter = [
    { title: "Proactive Approach", description: "Built around your business, not a one-size-fits-all template. We anticipate issues before they arise." },
    { title: "Ownership & Growth", description: "We take complete ownership, building systems that support your long-term growth and scalability." },
    { title: "Industry Expertise", description: "Practical, industry-specific solutions combining legal precision with operational clarity." },
    { title: "End-to-End Support", description: "From registration to annual filings, we handle everything so you can focus on your business." },
  ];

  const approachSteps = [
    { number: "01", icon: FileCheck, title: "Requirement Gathering", subtitle: "(Manual/Automated)", description: "We begin by collecting and documenting client needs and expectations for a project or system, covering both functional and non-functional aspects, constraints, and objectives." },
    { number: "02", icon: Bell, title: "Client Acknowledgment & Tracking", subtitle: "", description: "We promptly acknowledge client requests or inquiries and ensure their progress is tracked at every stage until resolution or closure." },
    { number: "03", icon: Search, title: "Document Review", subtitle: "", description: "All documents are carefully reviewed and analyzed to confirm accuracy, completeness, and compliance with established requirements." },
    { number: "04", icon: UserCheck, title: "Task Assignment", subtitle: "(Online/Offline)", description: "Tasks are assigned to the right team or individual based on skills, availability, and proximity to the task location, ensuring efficient execution." },
    { number: "05", icon: Activity, title: "Progress Monitoring", subtitle: "", description: "We continuously track and update the status of tasks to make sure they are completed on schedule and within budget." },
    { number: "06", icon: BarChart3, title: "Compliance Analysis", subtitle: "", description: "Through data analysis and metrics, we evaluate compliance with internal policies, industry standards, and legal regulations." },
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
                  <Shield className="h-4 w-4" />
                  Trusted Compliance Partner
                </span>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight">
                  Simplifying
                  <span className="block">compliance</span>
                  <span className="block text-accent">across India.</span>
                </h1>
              </div>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                An elite team of lawyers and compliance professionals committed to delivering end-to-end statutory and regulatory solutions with precision.
              </p>

              <div className="flex items-center gap-6 pt-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="text-sm text-muted-foreground font-medium">PAN India Coverage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="text-sm text-muted-foreground font-medium">Expert Legal Team</span>
                </div>
              </div>
            </div>

            {/* Right: Visual card */}
            <div className="animate-slide-in-right relative" style={{ animationDelay: '0.2s' }}>
              <div className="relative">
                <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-xl">
                  {/* Top area with visual */}
                  <div className="flex-1 bg-muted/30 flex items-center justify-center p-10">
                    <div className="text-center">
                      <div className="w-24 h-24 bg-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                        <Shield className="h-12 w-12 text-accent" />
                      </div>
                      <p className="font-semibold text-lg text-foreground">Robust Legal Frameworks</p>
                      <p className="text-muted-foreground text-sm mt-1">Built for every complexity</p>
                    </div>
                  </div>
                  {/* Bottom bar */}
                  <div className="border-t border-border p-5 flex items-center gap-4">
                    <div className="flex -space-x-2">
                      {["bg-blue-400", "bg-emerald-400", "bg-violet-400"].map((c, i) => (
                        <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-card`} />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">Expert team</span> ready to help
                    </p>
                  </div>
                </div>

                {/* Floating mini card */}
                <div className="absolute top-6 -right-6 bg-card border border-border rounded-2xl p-5 shadow-xl w-56 hidden md:block">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                      <TrendingUp className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Scale Safely</p>
                      <p className="text-xs text-muted-foreground mt-1 leading-snug">End-to-end framework shielding your growth</p>
                    </div>
                  </div>
                </div>

                {/* Decorative accent circle */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== WHO WE ARE - MAIN CONTENT ===================== */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent/5 dark:bg-accent/10 rounded-3xl p-8 md:p-12 border border-accent/15 dark:border-accent/20">
            <p className="section-tag text-sm font-semibold text-accent uppercase tracking-widest mb-4">Who We Are</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">About The Checklist Co.</h2>
            <div className="space-y-5 text-base text-muted-foreground leading-relaxed">
              <p>
                At The Checklist Co., we specialize in simplifying compliance for businesses across India. Our team of
                experienced lawyers and compliance professionals is committed to delivering end-to-end statutory and
                regulatory solutions with precision, transparency, and timeliness.
              </p>
              <p>
                We help organizations navigate complex frameworks with clarity, ensuring all requirements are met
                efficiently and without delay. More than a service provider, we position ourselves as a trusted
                partner—working alongside businesses to safeguard their operations, strengthen governance, and create
                long-term compliance confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== MISSION & VISION ===================== */}
      <section className="py-24 bg-muted/30 dark:bg-muted/10 border-y border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">Our Foundation</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Mission & Vision</h2>
            <p className="text-muted-foreground mt-4 text-lg">The driving force behind everything we do.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border bg-card hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors">
                    <Target className="h-7 w-7 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">Our Mission</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Deliver reliable, transparent, and cost-effective services, freeing businesses from compliance
                      burdens so they can focus on growth and innovation.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors">
                    <TrendingUp className="h-7 w-7 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">Our Vision</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      To become India's most trusted compliance partner, expanding from Southern India to serve
                      businesses nationwide with unmatched expertise and dedication.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ===================== OUR APPROACH ===================== */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div>
              <p className="section-tag text-sm font-semibold text-accent uppercase tracking-widest mb-4">Our Process</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground max-w-lg leading-tight">
                Our Approach to Organization
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-md">
              A systematic, step-by-step process that ensures nothing falls through the cracks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {approachSteps.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <Card key={index} className="border-border bg-card hover:border-accent/30 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 text-[100px] font-bold text-accent/5 leading-none pr-3 pt-1">
                    {step.number}
                  </div>
                  <CardContent className="p-7 relative z-10">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-muted/60 dark:bg-muted/30 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                        <StepIcon className="h-6 w-6 text-muted-foreground group-hover:text-accent transition-colors" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-accent mb-1">{step.number}</div>
                        <h3 className="text-lg font-semibold text-foreground leading-tight">
                          {step.title}
                          {step.subtitle && <span className="block text-sm text-muted-foreground font-normal mt-0.5">{step.subtitle}</span>}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== WHY WE ARE BETTER ===================== */}
      <section className="py-24 bg-muted/30 dark:bg-muted/10 border-y border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">Our Advantage</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Why We Are Better</h2>
            <p className="text-muted-foreground mt-4 text-lg">We go beyond basic consulting, becoming your proactive compliance partner.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {whyBetter.map((item, index) => (
              <Card key={index} className="border-border bg-card hover:border-accent/30 hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-7">
                  <div className="flex items-start gap-4">
                    <div className="bg-accent/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors">
                      <CheckCircle2 className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2 text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;