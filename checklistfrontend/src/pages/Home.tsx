import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckSquare, Shield, Users, TrendingUp, ArrowRight, CheckCircle2,
  Building2, Sparkles, Target, Zap, Lock, FileCheck, Puzzle, ChevronRight
} from "lucide-react";
import Layout from "@/components/Layout";
import { useEffect, useState } from "react";

const Home = () => {
  const [counters, setCounters] = useState({ startups: 0, clients: 0, departments: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);

  const stats = [
    { value: 700, suffix: "+", label: "Successful Startups", key: "startups", icon: TrendingUp },
    { value: 2000, suffix: "+", label: "Client Advisories", key: "clients", icon: Users },
    { value: 50, suffix: "+", label: "Departments Served", key: "departments", icon: Building2 },
    { value: "PAN India", suffix: "", label: "Coverage", key: "coverage", icon: Target },
  ];

  const values = [
    { icon: Shield, title: "Confidentiality", description: "We safeguard every client's data with absolute discretion and trust." },
    { icon: CheckCircle2, title: "Transparency", description: "Clear communication, honest timelines, and complete process visibility." },
    { icon: Users, title: "Client-First", description: "Every checklist and solution is personalized to your unique business needs." },
  ];

  const whyChoose = [
    { icon: Sparkles, title: "Personalized Solutions", description: "Custom checklists tailored to your business structure, industry requirements, and long-term goals." },
    { icon: Shield, title: "End-to-End Support", description: "From registration to annual filings, our expert team handles everything, providing complete peace of mind." },
    { icon: Target, title: "Proactive Approach", description: "Built around your unique business needs, not a generic one-size-fits-all template." },
    { icon: TrendingUp, title: "Ownership & Growth", description: "We take complete ownership, building robust systems that support your sustainable long-term growth." },
  ];

  const services = [
    { icon: Building2, title: "Real Estate Services", description: "Property registrations, stamp duty compliance, land use approvals, and comprehensive real estate advisory." },
    { icon: CheckSquare, title: "Legal Services", description: "Comprehensive legal advisory, contract drafting, agreement management, and dispute resolution." },
    { icon: Shield, title: "Compliance Services", description: "End-to-end regulatory compliance including GST, ITR, factory, establishment, and labor compliance." },
    { icon: TrendingUp, title: "Audit & Financial Services", description: "Company registrations, accounting services, statutory audits, tax planning, and financial consultancy." },
  ];

  const lovedBy = [
    { icon: Puzzle, title: "Flexibility That Fits You", description: "Our agile team delivers bespoke compliance and governance solutions tailored to your unique business needs." },
    { icon: Lock, title: "Security-First Technology", description: "We harness secure systems to boost your productivity and protect your sensitive business data." },
    { icon: FileCheck, title: "Process-Driven Excellence", description: "From complex documentation to intricate workflows, our team ensures every detail is handled with precision." },
    { icon: Zap, title: "One Size Fits One", description: "No two businesses are the same — we adopt a bespoke approach, creating solutions tailored just for you." },
  ];

  // Counter animation
  useEffect(() => {
    if (hasAnimated) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true);
          const animateCounter = (key: string, target: number) => {
            const duration = 1800;
            const steps = 60;
            const increment = target / steps;
            let count = 0;
            const interval = setInterval(() => {
              count += increment;
              if (count >= target) {
                setCounters(prev => ({ ...prev, [key]: target }));
                clearInterval(interval);
              } else {
                setCounters(prev => ({ ...prev, [key]: Math.floor(count) }));
              }
            }, duration / steps);
          };
          animateCounter("startups", 700);
          animateCounter("clients", 2000);
          animateCounter("departments", 50);
        }
      },
      { threshold: 0.3 }
    );
    const statsSection = document.getElementById('stats-section');
    if (statsSection) observer.observe(statsSection);
    return () => { if (statsSection) observer.unobserve(statsSection); };
  }, [hasAnimated]);

  return (
    <Layout>
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-background pt-20">
        {/* Subtle dot grid background */}
        <div className="absolute inset-0 dot-pattern opacity-40 dark:opacity-20" />

        {/* Soft gradient blobs */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-accent/8 rounded-full blur-[120px] pointer-events-none dark:bg-accent/5" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Text Content */}
            <div className="space-y-8">
              {/* Trust badge */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0s' }}>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent bg-accent/10 border border-accent/20 rounded-full px-4 py-2">
                  <Shield className="h-4 w-4" />
                  Trusted by 400+ Startups & Enterprises
                </span>
              </div>

              {/* Headline */}
              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight">
                  Your compliance
                  <span className="block">partner for</span>
                  <span className="block text-accent">every checklist.</span>
                </h1>
              </div>

              {/* Subtext */}
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                We transform complex regulations into clear roadmaps, provide bespoke legal solutions, and ensure your business operates with absolute confidence.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <Link to="/contact">
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-white font-semibold h-13 px-8 rounded-xl shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto"
                  >
                    Consult Our Experts
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-13 px-8 rounded-xl font-semibold border-border text-foreground hover:bg-muted/60 transition-all duration-200 w-full sm:w-auto"
                  >
                    Explore Services
                  </Button>
                </Link>
              </div>

              {/* Small social proof */}
              <div className="flex items-center gap-6 pt-2 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="text-sm text-muted-foreground font-medium">PAN India Coverage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="text-sm text-muted-foreground font-medium">700+ Startups Served</span>
                </div>
              </div>
            </div>

            {/* Right: Visual card */}
            <div className="animate-slide-in-right relative" style={{ animationDelay: '0.2s' }}>
              <div className="relative">
                {/* Main card */}
                <div className="bg-card border border-border rounded-3xl p-10 shadow-xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center">
                      <Building2 className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Excellence in Compliance</p>
                      <p className="text-sm text-muted-foreground">Guiding continuous growth</p>
                    </div>
                  </div>

                  {/* Stats grid inside card */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { num: "700+", label: "Startups" },
                      { num: "2000+", label: "Advisories" },
                      { num: "100%", label: "Compliance" },
                      { num: "PAN India", label: "Coverage" },
                    ].map((item, i) => (
                      <div key={i} className="bg-muted/50 dark:bg-muted/30 rounded-2xl p-5">
                        <p className="text-2xl font-bold text-foreground">{item.num}</p>
                        <p className="text-sm text-muted-foreground mt-1">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-5 py-4 shadow-lg flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">100% Success Rate</p>
                    <p className="text-xs text-muted-foreground">All compliance filings</p>
                  </div>
                </div>

                {/* Decorative accent circle */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== STATS SECTION ===================== */}
      <section
        id="stats-section"
        className="py-16 bg-card border-y border-border"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-border">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center px-8 py-4">
                  <Icon className="h-5 w-5 text-accent mx-auto mb-3 opacity-80" />
                  <div className="text-3xl md:text-4xl font-bold text-foreground mb-1 tracking-tight">
                    {stat.key === "coverage"
                      ? stat.value
                      : `${counters[stat.key as keyof typeof counters]}${stat.suffix}`}
                  </div>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== WHO WE ARE SECTION ===================== */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left image placeholder */}
            <div className="relative order-2 lg:order-1">
              <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-lg aspect-[4/3] flex flex-col justify-end">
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
            </div>

            {/* Right content */}
            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <p className="section-tag text-sm font-semibold text-accent uppercase tracking-widest mb-4">Who We Are</p>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Simplifying End-to-End Compliance
                </h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Based in Southern India, we are an elite team of lawyers and compliance professionals. Our vision is to expand nationwide, becoming the definitive partner for clarity, compliance, and absolute confidence.
              </p>

              <div className="space-y-5">
                {[
                  { icon: CheckSquare, title: "Clear Mission", desc: "Deliver reliable, transparent, and cost-effective services, freeing businesses to focus on their real growth." },
                  { icon: TrendingUp, title: "Strategic Vision", desc: "Building India's most trusted compliance partner, driving exponential growth through legal confidence." },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-5 group">
                    <div className="w-12 h-12 bg-card border border-border rounded-2xl flex items-center justify-center shrink-0 group-hover:border-accent/40 group-hover:bg-accent/5 transition-all duration-200 shadow-sm">
                      <item.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/about" className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all duration-200 text-sm">
                Learn more about us <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CORE VALUES ===================== */}
      <section className="py-24 bg-muted/30 dark:bg-muted/10 border-y border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">Our Foundation</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Core Values</h2>
            <p className="text-muted-foreground mt-4 text-lg">The principles that govern our every action and decision.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card
                  key={index}
                  className="border-border bg-card hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent/15 transition-colors">
                      <IconComponent className="h-7 w-7 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
            <div>
              <p className="section-tag text-sm font-semibold text-accent uppercase tracking-widest mb-4">Why Choose Us</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground max-w-lg leading-tight">
                Why The Checklist Co.?
              </h2>
            </div>
            <p className="text-lg text-muted-foreground max-w-md">
              We replace chaotic, reactive compliance with structured, proactive frameworks designed for scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChoose.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Card
                  key={index}
                  className="border-border bg-card hover:border-accent/30 hover:shadow-lg transition-all duration-300 group"
                >
                  <CardContent className="p-7">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/15 transition-colors">
                      <IconComponent className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== SERVICES SECTION ===================== */}
      <section className="py-24 bg-muted/30 dark:bg-muted/10 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Sticky left column */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 self-start space-y-6">
              <p className="section-tag text-sm font-semibold text-accent uppercase tracking-widest">Our Expertise</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                Premium Legal & Compliance Services
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Bespoke methodologies to ensure your enterprise not only meets standards, but sets them.
              </p>
              <Link to="/services">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-white font-semibold px-7 rounded-xl shadow-md shadow-accent/20 hover:-translate-y-0.5 transition-all duration-200"
                >
                  View All Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            {/* Services list */}
            <div className="lg:col-span-8 space-y-4">
              {services.map((service, index) => {
                const ActiveIcon = service.icon;
                return (
                  <Card
                    key={index}
                    className="border-border bg-card hover:border-accent/30 hover:shadow-lg transition-all duration-300 group"
                  >
                    <CardContent className="p-7 flex gap-6 items-start">
                      <div className="w-14 h-14 shrink-0 bg-muted/60 group-hover:bg-accent/10 rounded-2xl flex items-center justify-center transition-colors">
                        <ActiveIcon className="h-7 w-7 text-muted-foreground group-hover:text-accent transition-colors" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
                        <Link
                          to="/services"
                          className="inline-flex items-center gap-1.5 text-accent text-sm font-semibold hover:gap-2.5 transition-all duration-200"
                        >
                          Learn more <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== LOVED BY SECTION ===================== */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">What Sets Us Apart</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Loved by businesses</h2>
            <p className="text-muted-foreground mt-4 text-lg">The principles that make us the first choice for compliance excellence.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {lovedBy.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="bg-card border border-border rounded-2xl p-7 hover:border-accent/30 hover:shadow-lg transition-all duration-300 group">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/15 transition-colors">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== CTA SECTION ===================== */}
      {/* Light mode: soft warm bg with dark text. Dark mode: deep navy bg with light text. */}
      <section className="py-24 md:py-32 bg-slate-100 dark:bg-slate-950 relative overflow-hidden border-t border-border">
        {/* Subtle dot pattern overlay */}
        <div className="absolute inset-0 dot-pattern opacity-30 dark:opacity-5" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
            Ready to Elevate Your Legal Framework?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto">
            Join elite enterprises that trust The Checklist Co. to mandate excellence. Let's architect a partnership that guarantees long-term success.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link to="/contact">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-semibold text-base h-14 px-12 rounded-xl shadow-lg shadow-accent/20 hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto"
              >
                Schedule a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button
                size="lg"
                className="bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold text-base h-14 px-12 rounded-xl transition-all duration-200 w-full sm:w-auto"
              >
                View Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;