import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock, Send, Shield, ArrowRight, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        toast({
          title: "Message Sent!",
          description: "We'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        toast({
          title: "Error",
          description: data.message || "Something went wrong.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to send message. Please try again later.",
        variant: "destructive",
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    { icon: Phone, title: "Phone", value: "+91 70222 80402", href: "tel:+917022280402" },
    { icon: Mail, title: "Email", value: "marketing@thechecklistco.in", href: "mailto:marketing@thechecklistco.in" },
    { icon: MapPin, title: "Location", value: "H.B.R Layout, Bengaluru" },
    { icon: Clock, title: "Hours", value: "Mon-Sat: 9AM-7PM" },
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
                  <Send className="h-4 w-4" />
                  Get Expert Help Today
                </span>
              </div>

              <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight">
                  Let's talk
                  <span className="block">about your</span>
                  <span className="block text-accent">compliance.</span>
                </h1>
              </div>

              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                Get in touch with our compliance team. We're here to help you navigate legal complexities with confidence.
              </p>

              <div className="flex items-center gap-6 pt-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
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

            {/* Right: Contact Info Cards */}
            <div className="animate-slide-in-right relative" style={{ animationDelay: '0.2s' }}>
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
                    {contactInfo.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <div key={index} className="bg-muted/50 dark:bg-muted/30 rounded-2xl p-4 flex items-center gap-4">
                          <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                            <Icon className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{item.title}</p>
                            {item.href ? (
                              <a href={item.href} className="text-sm font-semibold text-foreground hover:text-accent transition-colors">{item.value}</a>
                            ) : (
                              <p className="text-sm font-semibold text-foreground">{item.value}</p>
                            )}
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
                    <p className="text-sm font-bold text-foreground">Quick Response</p>
                    <p className="text-xs text-muted-foreground">Within 24 hours</p>
                  </div>
                </div>

                {/* Decorative accent circle */}
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-full blur-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CONTACT FORM & MAP ===================== */}
      <section className="py-24 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <p className="section-tag text-sm font-semibold text-accent uppercase tracking-widest mb-4">Send a Message</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Drop Us a Line</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">Full Name *</label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Ravi Das" className="bg-card border-border" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">Phone Number</label>
                    <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+91-9876543210" className="bg-card border-border" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">Email Address *</label>
                  <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="abc@example.com" className="bg-card border-border" />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2 text-foreground">Subject *</label>
                  <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="How can we help you?" className="bg-card border-border" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">Message *</label>
                  <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} placeholder="Tell us about your legal matter..." className="bg-card border-border" />
                </div>

                <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-white font-semibold text-base h-14 rounded-xl shadow-lg shadow-accent/20 hover:shadow-accent/30 hover:-translate-y-0.5 transition-all duration-200">
                  Send Message
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>

            {/* Map & Business Hours */}
            <div className="space-y-6">
              <div className="rounded-2xl h-[400px] overflow-hidden border border-border shadow-lg">
                <iframe
                  title="The Checklist Co. Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.298869918205!2d77.6387!3d13.0267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17b7e34d77b5%3A0x9f7a55bff1ebda3b!2sH.B.R%20Layout%2C%20Bengaluru%2C%20India!5e0!3m2!1sen!2sin!4v1696528000000!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Business Hours Card - matching home CTA style */}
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
                    <span className="text-sm text-foreground font-medium">Monday - Saturday</span>
                    <span className="text-sm text-accent font-semibold">9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center bg-muted/50 dark:bg-muted/30 rounded-xl px-4 py-3">
                    <span className="text-sm text-foreground font-medium">Sunday</span>
                    <span className="text-sm text-muted-foreground font-medium">By Appointment Only</span>
                  </div>
                  <div className="flex justify-between items-center bg-accent/5 dark:bg-accent/10 border border-accent/15 rounded-xl px-4 py-3">
                    <span className="text-sm text-foreground font-medium">24/7 Support</span>
                    <a href="tel:+917022280402" className="text-sm text-accent font-semibold hover:underline">+91 70222 80402</a>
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
