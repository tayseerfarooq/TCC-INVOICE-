import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, Shield, CheckCircle2, ChevronDown } from "lucide-react";
import Layout from "@/components/Layout";

/* ─── WhatsApp helper ───────────────────────────────────────── */
const WA_NUMBER = "917022280402";
function waLink(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

function WAIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ─── Dropdown Options ──────────────────────────────────────── */
const INDUSTRY_OPTIONS = [
  "Agriculture",
  "Automobiles",
  "Banking & Finance",
  "Construction & Real Estate",
  "Consumer Durables",
  "E-commerce",
  "Education & Training",
  "FMCG",
  "Gems & Jewellery",
  "Healthcare & Pharmaceuticals",
  "Hospitality & Tourism",
  "Insurance",
  "IT & ITES",
  "Manufacturing",
  "Media & Entertainment",
  "Retail",
  "Telecom",
  "Other",
];

const SERVICE_OPTIONS = [
  "Business Compliance Services",
  "HR & Labour Compliance",
  "Contract Management",
  "License & Permit Services",
  "Pre-Construction Licenses",
  "Operational Licenses",
  "Post Compliance Returns & Filings",
  "Payroll & Statutory Compliance",
  "Government Audit Support",
  "Disciplinary Action Consulting",
  "Compliance Gap Rectification",
  "Legal Advisory",
  "Other / Custom Requirement",
];

/* ─── Custom Select ─────────────────────────────────────────── */
function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-2 text-foreground">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="w-full appearance-none h-11 px-4 pr-10 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/60 transition-all"
          style={{ color: value ? undefined : "hsl(var(--muted-foreground))" }}
        >
          <option value="" disabled hidden>{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt} style={{ color: "hsl(var(--foreground))" }}>{opt}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      </div>
    </div>
  );
}

/* ─── Main Contact Page ─────────────────────────────────────── */
const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    industry: "",
    serviceType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const set = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const isComplete = form.name.trim() && form.industry && form.serviceType;

  /* Build the WhatsApp message */
  function buildWAMessage() {
    return [
      `Hi The Checklist Co., I'd like to get in touch.`,
      ``,
      `👤 Name: ${form.name}`,
      form.phone ? `📞 Phone: ${form.phone}` : null,
      `🏭 Industry: ${form.industry}`,
      `🗂 Service Needed: ${form.serviceType}`,
      form.message ? `💬 Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }

  /* Build pre-filled mailto link */
  function buildMailtoLink() {
    const to = "marketing@thechecklistco.in";
    const subject = encodeURIComponent(`Enquiry from ${form.name} – ${form.serviceType}`);
    const body = encodeURIComponent(
      [
        `Hi The Checklist Co.,`,
        ``,
        `I'd like to enquire about your services. Here are my details:`,
        ``,
        `Name: ${form.name}`,
        form.phone ? `Phone: ${form.phone}` : null,
        `Industry: ${form.industry}`,
        `Service Needed: ${form.serviceType}`,
        form.message ? `\nMessage:\n${form.message}` : null,
        ``,
        `Looking forward to hearing from you.`,
        ``,
        `Regards,`,
        form.name,
      ]
        .filter((l) => l !== null)
        .join("\n")
    );
    return `mailto:${to}?subject=${subject}&body=${body}`;
  }

  /* Open the user's email app with a pre-filled email */
  function handleEmailClick(e: React.FormEvent) {
    e.preventDefault();
    window.location.href = buildMailtoLink();
    setSubmitted(true);
  }

  const contactInfo = [
    { icon: Phone, title: "Phone", value: "+91 70222 80402", href: "tel:+917022280402" },
    { icon: Mail, title: "Write to us", value: "marketing@thechecklistco.in", href: "mailto:marketing@thechecklistco.in" },
    { icon: MapPin, title: "Location", value: "R.T Nagar, Bengaluru", href: "https://www.google.com/maps/search/?api=1&query=13.022657181467864,77.5927136144676" },
    { icon: Clock, title: "Hours", value: "Mon–Sat: 9AM–8PM" },
  ];

  return (
    <Layout>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden bg-background pt-20">
        <div className="absolute inset-0 dot-pattern opacity-40 dark:opacity-20" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-accent/8 rounded-full blur-[120px] pointer-events-none dark:bg-accent/5" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="space-y-8">
              <div className="animate-fade-in-up" style={{ animationDelay: "0s" }}>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent bg-accent/10 border border-accent/20 rounded-full px-4 py-2">
                  <Send className="h-4 w-4" />
                  Get Expert Help Today
                </span>
              </div>
              <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight">
                  Let's talk
                  <span className="block">about your</span>
                  <span className="block text-accent">compliance.</span>
                </h1>
              </div>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                Get in touch with our compliance team. We're here to help you navigate legal complexities with confidence.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="text-sm text-muted-foreground font-medium">24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <span className="text-sm text-muted-foreground font-medium">Response within 24hrs</span>
                </div>
              </div>
            </div>

            {/* Right — contact info card */}
            <div className="animate-slide-in-right relative" style={{ animationDelay: "0.2s" }}>
              <div className="relative">
                <div className="bg-card border border-border rounded-3xl p-8 shadow-xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center">
                      <Shield className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Reach Out to Us</p>
                      <p className="text-sm text-muted-foreground">We'd love to hear from you</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {contactInfo.map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div key={i} className="bg-muted/50 dark:bg-muted/30 rounded-2xl p-4 flex items-center gap-4">
                          <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                            <Icon className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{item.title}</p>
                            {item.href ? (
                              <a
                                href={item.href}
                                target={item.href.startsWith("http") ? "_blank" : undefined}
                                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                className="text-sm font-semibold text-foreground hover:text-accent transition-colors"
                              >
                                {item.value}
                              </a>
                            ) : (
                              <p className="text-sm font-semibold text-foreground">{item.value}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                {/* floating badge */}
                <div className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-5 py-4 shadow-lg flex items-center gap-3">
                  <div className="w-9 h-9 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">Quick Response</p>
                    <p className="text-xs text-muted-foreground">Within 24 hours</p>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FORM + MAP ───────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14">

            {/* ── FORM ── */}
            <div>
              <p className="section-tag text-sm font-semibold text-accent uppercase tracking-widest mb-4">Get in Touch</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Tell us what you need</h2>
              <p className="text-muted-foreground mb-8">Fill in the details below and reach us via WhatsApp or send us a message directly.</p>

              {submitted ? (
                <div
                  className="rounded-2xl border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30 p-10 flex flex-col items-center text-center gap-4"
                  style={{ animation: "fade-in-up 0.3s ease-out both" }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-green-100 dark:bg-green-900/40 flex items-center justify-center">
                    <CheckCircle2 className="h-7 w-7 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">Message received!</h3>
                    <p className="text-muted-foreground text-sm max-w-sm">
                      Thank you, <strong>{form.name}</strong>. Our team will get back to you within 24 hours. You can also reach us instantly on WhatsApp.
                    </p>
                  </div>
                  <a
                    href={waLink(buildWAMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-green-500/10 border border-green-500/25 text-green-600 dark:text-green-400 text-sm font-medium hover:bg-green-500/20 transition-colors"
                  >
                    <WAIcon className="w-4 h-4" />
                    Continue on WhatsApp
                  </a>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", industry: "", serviceType: "", message: "" }); }}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
                  {/* Name + Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                        Full Name <span className="text-accent">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={set("name")}
                        required
                        placeholder="Ravi Das"
                        className="w-full h-11 px-4 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/60 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="+91 98765 43210"
                        className="w-full h-11 px-4 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/60 transition-all"
                      />
                    </div>
                  </div>

                  {/* Industry */}
                  <SelectField
                    id="industry"
                    label="Your Industry"
                    value={form.industry}
                    onChange={(v) => setForm((f) => ({ ...f, industry: v }))}
                    options={INDUSTRY_OPTIONS}
                    placeholder="Select your industry…"
                    required
                  />

                  {/* Service Type */}
                  <SelectField
                    id="serviceType"
                    label="Type of Service Needed"
                    value={form.serviceType}
                    onChange={(v) => setForm((f) => ({ ...f, serviceType: v }))}
                    options={SERVICE_OPTIONS}
                    placeholder="Select the service you need…"
                    required
                  />

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                      Tell us more <span className="text-muted-foreground font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      value={form.message}
                      onChange={set("message")}
                      rows={4}
                      placeholder="Any specific requirements, timeline, or questions you have…"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent/60 transition-all resize-none"
                    />
                  </div>

                  {/* Dual Action Buttons */}
                  <div className="pt-1 space-y-3">
                    {/* WhatsApp — primary action */}
                    <a
                      href={isComplete ? waLink(buildWAMessage()) : "#"}
                      target={isComplete ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      onClick={!isComplete ? (e) => e.preventDefault() : undefined}
                      className={`flex items-center justify-center gap-3 w-full h-13 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${isComplete
                        ? "bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/20 hover:-translate-y-0.5"
                        : "bg-green-500/30 text-green-700 dark:text-green-400 cursor-not-allowed opacity-60"
                        }`}
                    >
                      <WAIcon className="w-5 h-5" />
                      Continue on WhatsApp
                    </a>

                    {/* Divider */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-px bg-border" />
                      <span className="text-xs text-muted-foreground">or</span>
                      <div className="flex-1 h-px bg-border" />
                    </div>

                    {/* Send message — opens email client with pre-filled email */}
                    <button
                      type="button"
                      disabled={!isComplete}
                      onClick={isComplete ? handleEmailClick : undefined}
                      className={`flex items-center justify-center gap-2 w-full h-13 py-3.5 rounded-xl font-semibold text-sm border transition-all duration-200 ${isComplete
                        ? "bg-card border-border text-foreground hover:bg-muted hover:border-accent/40 hover:-translate-y-0.5"
                        : "bg-card border-border text-muted-foreground cursor-not-allowed opacity-50"
                        }`}
                    >
                      <Send className="h-4 w-4" />
                      Send us an Email
                    </button>

                    <p className="text-xs text-muted-foreground text-center pt-1">
                      WhatsApp is the fastest way to reach us. We typically reply within minutes.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* ── MAP + HOURS ── */}
            <div className="space-y-6">
              <div className="rounded-2xl h-[400px] overflow-hidden border border-border shadow-lg relative group">
                <iframe
                  title="The Checklist Co. Location"
                  src="https://maps.google.com/maps?q=13.022657181467864,77.5927136144676+(The+Checklist+Co.)&z=17&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="absolute bottom-4 right-4 z-10">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=13.022657181467864,77.5927136144676"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs font-semibold shadow-xl hover:bg-muted transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <MapPin className="h-4 w-4 text-accent" />
                    Open in Google Maps
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="bg-card border border-border rounded-2xl p-7 shadow-lg">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Business Hours</h3>
                    <p className="text-sm text-muted-foreground">We're here when you need us</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-muted/50 dark:bg-muted/30 rounded-xl px-4 py-3">
                    <span className="text-sm text-foreground font-medium">Monday – Saturday</span>
                    <span className="text-sm text-accent font-semibold">9:00 AM – 7:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center bg-muted/50 dark:bg-muted/30 rounded-xl px-4 py-3">
                    <span className="text-sm text-foreground font-medium">Sunday</span>
                    <span className="text-sm text-muted-foreground font-medium">By Appointment Only</span>
                  </div>
                  <div className="flex justify-between items-center bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-2">
                      <WAIcon className="w-4 h-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-foreground font-medium">WhatsApp — fastest response</span>
                    </div>
                    <a
                      href={waLink("Hi The Checklist Co., I have an enquiry.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-green-600 dark:text-green-400 font-semibold hover:underline"
                    >
                      Chat now →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
