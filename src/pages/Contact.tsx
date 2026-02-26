// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Card, CardContent } from "@/components/ui/card";
// import { Phone, Mail, MapPin, Clock } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Layout from "@/components/Layout";
// import PageHero from "@/components/PageHero";

// const Contact = () => {
//   const { toast } = useToast();
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // This will be connected to Django backend
//     toast({
//       title: "Message Sent!",
//       description: "We'll get back to you within 24 hours.",
//     });
//     setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   return (
//     <Layout>
//       <PageHero
//         title="Contact Us"
//         subtitle="Get in touch with our compliance team. We're here to help."
//         imageUrl="/placeholder.svg"
//         kicker="Contact"
//       />

//       {/* Contact Info Cards */}
//       <section className="py-12 px-4">
//         <div className="container mx-auto">
//           <div className="grid md:grid-cols-4 gap-6 mb-16">
//             <Card className="border-border text-center">
//               <CardContent className="pt-6">
//                 <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Phone className="h-6 w-6 text-accent" />
//                 </div>
//                 <h3 className="font-semibold mb-2 text-primary">Phone</h3>
//                 <p className="text-sm text-muted-foreground">+91 70222 80402</p>
//               </CardContent>
//             </Card>

//             <Card className="border-border text-center">
//               <CardContent className="pt-6">
//                 <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Mail className="h-6 w-6 text-accent" />
//                 </div>
//                 <h3 className="font-semibold mb-2 text-primary">Email</h3>
//                 <p className="text-sm text-muted-foreground">contact@thechecklistco.in</p>
//               </CardContent>
//             </Card>

//             <Card className="border-border text-center">
//               <CardContent className="pt-6">
//                 <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <MapPin className="h-6 w-6 text-accent" />
//                 </div>
//                 <h3 className="font-semibold mb-2 text-primary">Location</h3>
//                 <p className="text-sm text-muted-foreground">Southern India</p>
//               </CardContent>
//             </Card>

//             <Card className="border-border text-center">
//               <CardContent className="pt-6">
//                 <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Clock className="h-6 w-6 text-accent" />
//                 </div>
//                 <h3 className="font-semibold mb-2 text-primary">Hours</h3>
//                 <p className="text-sm text-muted-foreground">Mon-Sat: 9AM-7PM</p>
//               </CardContent>
//             </Card>
//           </div>

//           <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
//             {/* Contact Form */}
//             <div>
//               <h2 className="text-3xl font-bold text-primary mb-6">Send Us a Message</h2>
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid md:grid-cols-2 gap-4">
//                   <div>
//                     <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
//                       Full Name *
//                     </label>
//                     <Input
//                       id="name"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                       placeholder="John Doe"
//                     />
//                   </div>
//                   <div>
//                     <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">
//                       Phone Number
//                     </label>
//                     <Input
//                       id="phone"
//                       name="phone"
//                       type="tel"
//                       value={formData.phone}
//                       onChange={handleChange}
//                       placeholder="(555) 123-4567"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
//                     Email Address *
//                   </label>
//                   <Input
//                     id="email"
//                     name="email"
//                     type="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     placeholder="john@example.com"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="subject" className="block text-sm font-medium mb-2 text-foreground">
//                     Subject *
//                   </label>
//                   <Input
//                     id="subject"
//                     name="subject"
//                     value={formData.subject}
//                     onChange={handleChange}
//                     required
//                     placeholder="How can we help you?"
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
//                     Message *
//                   </label>
//                   <Textarea
//                     id="message"
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                     rows={6}
//                     placeholder="Tell us about your legal matter..."
//                   />
//                 </div>

//                 <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-primary font-semibold">
//                   Send Message
//                 </Button>
//               </form>
//             </div>

//             {/* Map Placeholder */}
//             <div>
//               <div className="bg-muted rounded-lg h-[500px] flex items-center justify-center border border-border">
//                 <div className="text-center">
//                   <MapPin className="h-12 w-12 text-accent mx-auto mb-4" />
//                   <p className="text-muted-foreground">Map Integration Placeholder</p>
//                   <p className="text-sm text-muted-foreground mt-2">
//                     Southern India<br />
//                     Expanding PAN India
//                   </p>
//                 </div>
//               </div>
//               <div className="mt-6 p-6 bg-primary text-primary-foreground rounded-lg">
//                 <h3 className="font-semibold mb-2 text-accent">Business Hours</h3>
//                 <div className="space-y-1 text-sm">
//                   <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
//                   <p>Sunday: By Appointment Only</p>
//                   <p className="text-accent mt-3">24/7 Support: +91 70222 80402</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default Contact;



////////



// import { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Card, CardContent } from "@/components/ui/card";
// import { Phone, Mail, MapPin, Clock } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import Layout from "@/components/Layout";
// import PageHero from "@/components/PageHero";

// const Contact = () => {
//   const { toast } = useToast();
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     subject: "",
//     message: "",
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     toast({
//       title: "Message Sent!",
//       description: "We'll get back to you within 24 hours.",
//     });
//     setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   return (
//     <Layout>
//       <PageHero
//         title="Contact Us"
//         subtitle="Get in touch with our compliance team. We're here to help."
//         kicker="Contact"
//       />

//       {/* Contact Info Cards */}
//       <section className="py-12 px-4">
//         <div className="container mx-auto">
//           <div className="grid md:grid-cols-4 gap-6 mb-16">
//             <Card className="border-border text-center">
//               <CardContent className="pt-6">
//                 <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Phone className="h-6 w-6 text-accent" />
//                 </div>
//                 <h3 className="font-semibold mb-2 text-primary">Phone</h3>
//                 <p className="text-sm text-muted-foreground">+91 70222 80402</p>
//               </CardContent>
//             </Card>

//             <Card className="border-border text-center">
//               <CardContent className="pt-6">
//                 <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Mail className="h-6 w-6 text-accent" />
//                 </div>
//                 <h3 className="font-semibold mb-2 text-primary">Email</h3>
//                 <p className="text-sm text-muted-foreground">css@thechecklistco.in</p>
//               </CardContent>
//             </Card>

//             <Card className="border-border text-center">
//               <CardContent className="pt-6">
//                 <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <MapPin className="h-6 w-6 text-accent" />
//                 </div>
//                 <h3 className="font-semibold mb-2 text-primary">Location</h3>
//                 <p className="text-sm text-muted-foreground">H.B.R Layout, Bengaluru</p>
//               </CardContent>
//             </Card>

//             <Card className="border-border text-center">
//               <CardContent className="pt-6">
//                 <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
//                   <Clock className="h-6 w-6 text-accent" />
//                 </div>
//                 <h3 className="font-semibold mb-2 text-primary">Hours</h3>
//                 <p className="text-sm text-muted-foreground">Mon-Sat: 9AM-7PM</p>
//               </CardContent>
//             </Card>
//           </div>

//           <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
//             {/* Contact Form */}
//             <div>
//               <h2 className="text-3xl font-bold text-primary mb-6">Send Us a Message</h2>
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid md:grid-cols-2 gap-4">
//                   <div>
//                     <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
//                       Full Name *
//                     </label>
//                     <Input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
//                   </div>
//                   <div>
//                     <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">
//                       Phone Number
//                     </label>
//                     <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="(555) 123-4567" />
//                   </div>
//                 </div>

//                 <div>
//                   <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
//                     Email Address *
//                   </label>
//                   <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
//                 </div>

//                 <div>
//                   <label htmlFor="subject" className="block text-sm font-medium mb-2 text-foreground">
//                     Subject *
//                   </label>
//                   <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="How can we help you?" />
//                 </div>

//                 <div>
//                   <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
//                     Message *
//                   </label>
//                   <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} placeholder="Tell us about your legal matter..." />
//                 </div>

//                 <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-primary font-semibold">
//                   Send Message
//                 </Button>
//               </form>
//             </div>

//             {/* Map Placeholder */}
//             <div>
//               <div className="bg-muted rounded-lg h-[500px] flex items-center justify-center border border-border overflow-hidden">
//                 {/* Google Maps Placeholder */}
//                 <iframe
//                   title="The Checklist Co. Location"
//                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.298869918205!2d77.6387!3d13.0267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17b7e34d77b5%3A0x9f7a55bff1ebda3b!2sH.B.R%20Layout%2C%20Bengaluru%2C%20India!5e0!3m2!1sen!2sin!4v1696528000000!5m2!1sen!2sin"
//                   width="100%"
//                   height="500"
//                   style={{ border: 0 }}
//                   allowFullScreen={true}
//                   loading="lazy"
//                   referrerPolicy="no-referrer-when-downgrade"
//                 ></iframe>
//               </div>
//               <div className="mt-6 p-6 bg-primary dark:bg-primary/90 text-primary-foreground rounded-lg transition-colors">
//                 <h3 className="font-semibold mb-2 text-accent">Business Hours</h3>
//                 <div className="space-y-1 text-sm">
//                   <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
//                   <p>Sunday: By Appointment Only</p>
//                   <p className="text-accent mt-3">24/7 Support: +91 70222 80402</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default Contact;




import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";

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
          description: "We’ll get back to you within 24 hours.",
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

  return (
    <Layout>
      <section className="relative pt-32 pb-12 px-4 text-center overflow-hidden bg-gradient-to-br from-background via-muted/30 to-accent/10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50" />
        <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">Contact Us</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Get in touch with our compliance team. We're here to help.
        </p>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-6 mb-16">
            <Card className="border-border text-center">
              <CardContent className="pt-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2 text-primary">Phone</h3>
                <a
                  href="tel:+918001234567"
                  className="text-sm text-accent hover:underline cursor-pointer"
                >
                  +91 70222 80402
                </a>
              </CardContent>
            </Card>

            <Card className="border-border text-center">
              <CardContent className="pt-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2 text-primary">Email</h3>
                <a
                  href="mailto:css@thechecklistco.in"
                  className="text-sm text-accent hover:underline cursor-pointer"
                >
                  css@thechecklistco.in
                </a>
              </CardContent>
            </Card>

            <Card className="border-border text-center">
              <CardContent className="pt-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2 text-primary">Location</h3>
                <p className="text-sm text-muted-foreground">H.B.R Layout, Bengaluru</p>
              </CardContent>
            </Card>

            <Card className="border-border text-center">
              <CardContent className="pt-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2 text-primary">Hours</h3>
                <p className="text-sm text-muted-foreground">Mon-Sat: 9AM-7PM</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2 text-foreground">
                      Full Name *
                    </label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Ravi Das" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2 text-foreground">
                      Phone Number
                    </label>
                    <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+91-9876543210" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-foreground">
                    Email Address *
                  </label>
                  <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="abc@example.com" />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2 text-foreground">
                    Subject *
                  </label>
                  <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} required placeholder="How can we help you?" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-foreground">
                    Message *
                  </label>
                  <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} placeholder="Tell us about your legal matter..." />
                </div>

                <Button type="submit" size="lg" className="w-full bg-accent hover:bg-accent/90 text-primary font-semibold">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Google Map Dark Mode */}
            <div>
              <div className="rounded-lg h-[500px] overflow-hidden border border-border">
                <iframe
                  title="The Checklist Co. Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.298869918205!2d77.6387!3d13.0267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17b7e34d77b5%3A0x9f7a55bff1ebda3b!2sH.B.R%20Layout%2C%20Bengaluru%2C%20India!5e0!3m2!1sen!2sin!4v1696528000000!5m2!1sen!2sin&theme=dark"
                  width="100%"
                  height="500"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              <div className="mt-6 p-6 bg-muted text-foreground dark:bg-primary dark:text-primary-foreground rounded-lg transition-colors">
                <h3 className="font-semibold mb-2 text-accent">Business Hours</h3>
                <div className="space-y-1 text-sm">
                  <p>Monday - Saturday: 9:00 AM - 7:00 PM</p>
                  <p>Sunday: By Appointment Only</p>
                  <p className="text-accent mt-3">24/7 Support: +91 70222 80402</p>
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
