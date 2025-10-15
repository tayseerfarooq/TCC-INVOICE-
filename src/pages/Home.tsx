// const values = [
//   { icon: Shield, title: "Confidentiality", description: "We safeguard every client's data with absolute discretion and trust" },
//   { icon: CheckCircle2, title: "Transparency", description: "Clear communication, honest timelines, and complete process visibility" },
//   { icon: Users, title: "Client-First Approach", description: "Every checklist and solution is personalized to your business needs" },
// ];import { Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { CheckSquare, Shield, Users, TrendingUp, ArrowRight, CheckCircle2, Building2, Store, Sparkles, Clock, Target } from "lucide-react";
// import Layout from "@/components/Layout";
// import { useEffect, useState } from "react";
// import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

// const Home = () => {
// const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
// const [currentIndex, setCurrentIndex] = useState(0);
// const [isPaused, setIsPaused] = useState(false);
// const [counters, setCounters] = useState({ startups: 0, clients: 0, departments: 0 });
// const [hasAnimated, setHasAnimated] = useState(false);

// const stats = [
//   { value: 700, suffix: "+", label: "Successful Startups", key: "startups" },
//   { value: 2000, suffix: "+", label: "Client Advisory & Services", key: "clients" },
//   { value: 50, suffix: "+", label: "Departments Consulting", key: "departments" },
//   { value: "PAN India", suffix: "", label: "Coverage", key: "coverage" },
// ];

// // Counter animation effect
// useEffect(() => {
//   if (hasAnimated) return;

//   const observer = new IntersectionObserver(
//     (entries) => {
//       if (entries[0].isIntersecting) {
//         setHasAnimated(true);
        
//         // Animate startups counter
//         const startupDuration = 2000;
//         const startupSteps = 60;
//         const startupIncrement = 700 / startupSteps;
//         let startupCount = 0;
        
//         const startupInterval = setInterval(() => {
//           startupCount += startupIncrement;
//           if (startupCount >= 700) {
//             setCounters(prev => ({ ...prev, startups: 700 }));
//             clearInterval(startupInterval);
//           } else {
//             setCounters(prev => ({ ...prev, startups: Math.floor(startupCount) }));
//           }
//         }, startupDuration / startupSteps);

//         // Animate clients counter
//         const clientDuration = 2000;
//         const clientSteps = 60;
//         const clientIncrement = 2000 / clientSteps;
//         let clientCount = 0;
        
//         const clientInterval = setInterval(() => {
//           clientCount += clientIncrement;
//           if (clientCount >= 2000) {
//             setCounters(prev => ({ ...prev, clients: 2000 }));
//             clearInterval(clientInterval);
//           } else {
//             setCounters(prev => ({ ...prev, clients: Math.floor(clientCount) }));
//           }
//         }, clientDuration / clientSteps);

//         // Animate departments counter
//         const deptDuration = 2000;
//         const deptSteps = 60;
//         const deptIncrement = 50 / deptSteps;
//         let deptCount = 0;
        
//         const deptInterval = setInterval(() => {
//           deptCount += deptIncrement;
//           if (deptCount >= 50) {
//             setCounters(prev => ({ ...prev, departments: 50 }));
//             clearInterval(deptInterval);
//           } else {
//             setCounters(prev => ({ ...prev, departments: Math.floor(deptCount) }));
//           }
//         }, deptDuration / deptSteps);
//       }
//     },
//     { threshold: 0.5 }
//   );

//   const statsSection = document.getElementById('stats-section');
//   if (statsSection) {
//     observer.observe(statsSection);
//   }

//   return () => {
//     if (statsSection) {
//       observer.unobserve(statsSection);
//     }
//   };
// }, [hasAnimated]);

// const whyChoose = [
//   {
//     icon: Sparkles,
//     title: "Personalized Solutions",
//     description: "Custom checklists tailored to your business structure, industry requirements, and long-term goals",
//   },
//   {
//     icon: Shield,
//     title: "End-to-End Support",
//     description: "From registration to annual filings, our expert team handles everything, providing complete peace of mind",
//   },
//   {
//     icon: Target,
//     title: "Proactive Approach",
//     description: "Built around your unique business needs, not a generic one-size-fits-all template",
//   },
//   {
//     icon: TrendingUp,
//     title: "Ownership & Growth",
//     description: "We take complete ownership, building robust systems that support your sustainable long-term growth",
//   },
// ];

// const services = [
//   {
//     icon: Building2,
//     title: "Real Estate Services",
//     description: "Property registrations, stamp duty compliance, land use approvals, and comprehensive real estate advisory.",
//   },
//   {
//     icon: CheckSquare,
//     title: "Legal Services",
//     description: "Comprehensive legal advisory, contract drafting, agreement management, and dispute resolution.",
//   },
//   {
//     icon: Shield,
//     title: "Compliance Services",
//     description: "End-to-end regulatory compliance including GST, ITR, factory, establishment, and labor compliance.",
//   },
//   {
//     icon: TrendingUp,
//     title: "Audit & Financial Services",
//     description: "Company registrations, accounting services, statutory audits, tax planning, and financial consultancy.",
//   },
// ];

// const clients = [
//   { name: "Amazon", icon: Store },
//   { name: "Zomato", icon: Store },
//   { name: "Flipkart", icon: Store },
//   { name: "Giva", icon: Store },
// ];

// useEffect(() => {
//   if (!carouselApi) return;
//   const onSelect = () => setCurrentIndex(carouselApi.selectedScrollSnap());
//   carouselApi.on("select", onSelect);
//   onSelect();
//   return () => {
//     carouselApi.off("select", onSelect);
//   };
// }, [carouselApi]);

// useEffect(() => {
//   if (!carouselApi) return;
//   const interval = setInterval(() => {
//     if (!isPaused) {
//       carouselApi.scrollNext();
//     }
//   }, 4000);
//   return () => clearInterval(interval);
// }, [carouselApi, isPaused]);

// return (
//   <Layout>
//     {/* Hero Section */}
//     <section className="relative pt-32 pb-24 px-4 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] opacity-10" />
      
//       {/* Animated glow accents */}
//       <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-20 blur-3xl animate-pulse" />
//       <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
//       <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-[hsl(var(--gold-glow))] opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      
//       <div className="container mx-auto relative z-10">
//         <div className="max-w-4xl mx-auto text-center space-y-8">
//           <div className="inline-block animate-fade-in">
//             <div className="bg-accent/10 border border-accent/30 rounded-full px-6 py-2 backdrop-blur-sm">
//               <span className="text-sm font-medium text-accent flex items-center gap-2">
//                 <Sparkles className="h-4 w-4" />
//                 Rooted in Southern India | Expanding PAN India
//               </span>
//             </div>
//           </div>
          
//           <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight font-display animate-fade-in-up">
//             <span className="bg-clip-text text-transparent bg-gradient-to-b from-[hsl(var(--foreground))] via-[hsl(var(--foreground))] to-[hsl(var(--accent))]">
//               The Checklist Co.
//             </span>
//             <span className="text-accent block mt-3 text-3xl md:text-4xl lg:text-5xl">Your compliance partner for every checklist</span>
//           </h1>
          
//           <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
//             At The Checklist Co., we don't just tick boxes—we simplify your entire compliance journey. 
//             We transform complex regulations into clear roadmaps, provide expert legal solutions, and ensure your business stays 100% compliant.
//           </p>
          
//           <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
//             <Link to="/contact">
//               <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105">
//                 Get Started
//                 <ArrowRight className="ml-2 h-5 w-5" />
//               </Button>
//             </Link>
//             <Link to="/services">
//               <Button size="lg" variant="outline" className="font-semibold border-2 hover:border-accent hover:text-accent transition-all">
//                 Our Services
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* Stats Section */}
//     <section id="stats-section" className="py-16 bg-muted/50 backdrop-blur-sm">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//           {stats.map((stat, index) => (
//             <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
//               <div className="flex justify-center mb-3">
//                 <div className="bg-accent/10 p-3 rounded-full group-hover:bg-accent/20 transition-colors">
//                   {index === 0 && <TrendingUp className="h-6 w-6 text-accent" />}
//                   {index === 1 && <Users className="h-6 w-6 text-accent" />}
//                   {index === 2 && <Building2 className="h-6 w-6 text-accent" />}
//                   {index === 3 && <Target className="h-6 w-6 text-accent" />}
//                 </div>
//               </div>
//               <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
//                 {stat.key === "coverage" ? stat.value : `${counters[stat.key as keyof typeof counters]}${stat.suffix}`}
//               </div>
//               <div className="text-sm md:text-base text-muted-foreground font-medium">{stat.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>

//     {/* Who We Are Section */}
//     <section className="py-24 px-4">
//       <div className="container mx-auto max-w-5xl">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Who We Are</h2>
//           <p className="text-lg md:text-xl text-foreground leading-relaxed max-w-4xl mx-auto">
//             At The Checklist Co., we are a team of passionate lawyers and compliance professionals with a single vision: 
//             to simplify and streamline end-to-end compliance for businesses. Rooted in Southern India, our goal is to 
//             expand nationwide, becoming the trusted partner for clarity, compliance, and confidence.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8 mt-12">
//           <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-lg transition-all hover:scale-105">
//             <CardContent className="pt-8 pb-8">
//               <div className="flex items-start space-x-4">
//                 <div className="bg-accent/20 p-3 rounded-lg">
//                   <CheckSquare className="h-8 w-8 text-accent flex-shrink-0" />
//                 </div>
//                 <div>
//                   <h3 className="text-2xl font-semibold mb-3 text-primary">Our Mission</h3>
//                   <p className="text-foreground leading-relaxed">
//                     Deliver reliable, transparent, and cost-effective services, freeing businesses from compliance burdens so they can focus on growth and innovation.
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-lg transition-all hover:scale-105">
//             <CardContent className="pt-8 pb-8">
//               <div className="flex items-start space-x-4">
//                 <div className="bg-accent/20 p-3 rounded-lg">
//                   <TrendingUp className="h-8 w-8 text-accent flex-shrink-0" />
//                 </div>
//                 <div>
//                   <h3 className="text-2xl font-semibold mb-3 text-primary">Our Vision</h3>
//                   <p className="text-foreground leading-relaxed">
//                     Building India's most trusted compliance partner—empowering businesses through clarity, driving growth through legal confidence, and enabling companies to scale confidently.
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </section>

//     {/* Core Values Section */}
//     <section className="py-24 px-4 bg-muted/30">
//       <div className="container mx-auto max-w-6xl">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Our Core Values</h2>
//           <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
//             The principles that guide everything we do
//           </p>
//         </div>
        
//         <div className="grid md:grid-cols-3 gap-8">
//           {values.map((value, index) => {
//             const IconComponent = value.icon;
//             return (
//               <Card key={index} className="border-accent/20 bg-card hover:shadow-xl transition-all duration-300 hover:scale-105 group">
//                 <CardContent className="pt-10 pb-8 text-center">
//                   <div className="bg-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-colors">
//                     <IconComponent className="h-10 w-10 text-accent" />
//                   </div>
//                   <h3 className="text-2xl font-semibold mb-4 text-primary">{value.title}</h3>
//                   <p className="text-muted-foreground leading-relaxed">{value.description}</p>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>
//       </div>
//     </section>

//     {/* Why Choose Section */}
//     <section className="py-24 px-4">
//       <div className="container mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Why Choose The Checklist Co?</h2>
//           <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
//             Our unique approach brings clarity over chaos, guiding you with transparency and precision. 
//             We craft personalized checklists and are deeply committed to deadlines, ensuring all statutory 
//             requirements are met on time, every time.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
//           {whyChoose.map((item, index) => {
//             const IconComponent = item.icon;
//             return (
//               <Card key={index} className="border-border hover:border-accent transition-all hover:shadow-xl group">
//                 <CardContent className="pt-8 pb-8">
//                   <div className="bg-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
//                     <IconComponent className="h-7 w-7 text-accent" />
//                   </div>
//                   <h3 className="text-xl font-semibold mb-4 text-primary">{item.title}</h3>
//                   <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>
//       </div>
//     </section>

//     {/* Services Section - Carousel */}
//     <section className="py-20 px-4">
//       <div className="container mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-primary mb-2">Our Services</h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Comprehensive services across various domains to ensure your business remains compliant and operates smoothly
//           </p>
//         </div>

//         <div
//           onMouseEnter={() => setIsPaused(true)}
//           onMouseLeave={() => setIsPaused(false)}
//           className="relative max-w-5xl mx-auto"
//         >
//           <Carousel setApi={setCarouselApi} opts={{ loop: true, align: "start" }}>
//             <CarouselContent>
//               {services.map((service, index) => {
//                 const ActiveIcon = service.icon;
//                 const isActive = index === currentIndex;
//                 return (
//                   <CarouselItem key={service.title} className="md:basis-1/2 lg:basis-1/3">
//                     <Card className={`border-border transition-all duration-300 ${isActive ? "border-accent shadow-lg" : "hover:border-accent"}`}>
//                       <CardContent className="pt-8">
//                         <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-accent/10 ${isActive ? "ring-2 ring-accent" : ""}`}>
//                           <ActiveIcon className={`h-8 w-8 text-accent ${isActive ? "scale-110" : ""}`} />
//                         </div>
//                         <h3 className="text-xl font-semibold mb-3 text-primary text-center">{service.title}</h3>
//                         <p className="text-muted-foreground mb-4 text-center">{service.description}</p>
//                         <div className="text-center">
//                           <Link to="/services" className="text-accent hover:underline font-medium inline-flex items-center">
//                             Learn More <ArrowRight className="ml-2 h-4 w-4" />
//                           </Link>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </CarouselItem>
//                 );
//               })}
//             </CarouselContent>
//             <CarouselPrevious className="-left-6 md:-left-12" />
//             <CarouselNext className="-right-6 md:-right-12" />
//           </Carousel>
//         </div>
//       </div>
//     </section>

//     {/* Target Clients */}
//     <section className="py-24 px-4">
//       <div className="container mx-auto">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Projected Clients</h2>
//           <p className="text-lg md:text-xl text-muted-foreground">Trusted by leading businesses across India</p>
//         </div>
        
//         <div className="max-w-5xl mx-auto">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16">
//             {clients.map((client, index) => (
//               <Card key={index} className="border-border text-center hover:border-accent transition-all hover:shadow-lg group">
//                 <CardContent className="pt-8 pb-8">
//                   <div className="bg-accent/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
//                     <client.icon className="h-10 w-10 text-accent" />
//                   </div>
//                   <p className="font-semibold text-lg text-primary">{client.name}</p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
          
//           <div className="bg-muted/50 rounded-2xl p-8 space-y-4">
//             <h3 className="text-2xl font-semibold text-center text-primary mb-6">Target Segments</h3>
//             <div className="grid md:grid-cols-3 gap-4">
//               {[
//                 "Emerging startups in South India",
//                 "Hospitality & F&B chains",
//                 "Manufacturing clusters in Southern Region"
//               ].map((segment, index) => (
//                 <div key={index} className="flex items-center gap-3 bg-background p-4 rounded-lg">
//                   <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0" />
//                   <p className="text-foreground font-medium">{segment}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>

//     {/* CTA Section */}
//     <section className="py-24 px-4 relative overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] opacity-20" />
//       <div className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-20 blur-3xl" />
//       <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-20 blur-3xl" />
      
//       <div className="container mx-auto max-w-4xl relative z-10 text-center">
//         <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary">Ready to Simplify Your Compliance?</h2>
//         <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
//           Join hundreds of businesses that trust us with their compliance needs. Let's build a partnership that ensures your success.
//         </p>
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <Link to="/contact">
//             <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105">
//               Get Started Today
//               <ArrowRight className="ml-2 h-5 w-5" />
//             </Button>
//           </Link>
//           <Link to="/services">
//             <Button size="lg" variant="outline" className="font-semibold border-2 hover:border-accent hover:text-accent transition-all">
//               Explore Services
//             </Button>
//           </Link>
//         </div>
//       </div>
//     </section>
//   </Layout>
// );
// };

// export default Home;



import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckSquare, Shield, Users, TrendingUp, ArrowRight, CheckCircle2, Building2, Store, Sparkles, Clock, Target, Zap, Lock, FileCheck, Puzzle } from "lucide-react";
import Layout from "@/components/Layout";
import { useEffect, useState } from "react";
import { Carousel, CarouselApi, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const Home = () => {
const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);
const [currentIndex, setCurrentIndex] = useState(0);
const [isPaused, setIsPaused] = useState(false);
const [counters, setCounters] = useState({ startups: 0, clients: 0, departments: 0 });
const [hasAnimated, setHasAnimated] = useState(false);

const stats = [
  { value: 700, suffix: "+", label: "Successful Startups", key: "startups" },
  { value: 2000, suffix: "+", label: "Client Advisory & Services", key: "clients" },
  { value: 50, suffix: "+", label: "Departments Consulting", key: "departments" },
  { value: "PAN India", suffix: "", label: "Coverage", key: "coverage" },
];

const values = [
  { icon: Shield, title: "Confidentiality", description: "We safeguard every client's data with absolute discretion and trust" },
  { icon: CheckCircle2, title: "Transparency", description: "Clear communication, honest timelines, and complete process visibility" },
  { icon: Users, title: "Client-First Approach", description: "Every checklist and solution is personalized to your business needs" },
];

// Counter animation effect
useEffect(() => {
  if (hasAnimated) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        setHasAnimated(true);
        
        const startupDuration = 2000;
        const startupSteps = 60;
        const startupIncrement = 700 / startupSteps;
        let startupCount = 0;
        
        const startupInterval = setInterval(() => {
          startupCount += startupIncrement;
          if (startupCount >= 700) {
            setCounters(prev => ({ ...prev, startups: 700 }));
            clearInterval(startupInterval);
          } else {
            setCounters(prev => ({ ...prev, startups: Math.floor(startupCount) }));
          }
        }, startupDuration / startupSteps);

        const clientDuration = 2000;
        const clientSteps = 60;
        const clientIncrement = 2000 / clientSteps;
        let clientCount = 0;
        
        const clientInterval = setInterval(() => {
          clientCount += clientIncrement;
          if (clientCount >= 2000) {
            setCounters(prev => ({ ...prev, clients: 2000 }));
            clearInterval(clientInterval);
          } else {
            setCounters(prev => ({ ...prev, clients: Math.floor(clientCount) }));
          }
        }, clientDuration / clientSteps);

        const deptDuration = 2000;
        const deptSteps = 60;
        const deptIncrement = 50 / deptSteps;
        let deptCount = 0;
        
        const deptInterval = setInterval(() => {
          deptCount += deptIncrement;
          if (deptCount >= 50) {
            setCounters(prev => ({ ...prev, departments: 50 }));
            clearInterval(deptInterval);
          } else {
            setCounters(prev => ({ ...prev, departments: Math.floor(deptCount) }));
          }
        }, deptDuration / deptSteps);
      }
    },
    { threshold: 0.5 }
  );

  const statsSection = document.getElementById('stats-section');
  if (statsSection) {
    observer.observe(statsSection);
  }

  return () => {
    if (statsSection) {
      observer.unobserve(statsSection);
    }
  };
}, [hasAnimated]);

const whyChoose = [
  {
    icon: Sparkles,
    title: "Personalized Solutions",
    description: "Custom checklists tailored to your business structure, industry requirements, and long-term goals",
  },
  {
    icon: Shield,
    title: "End-to-End Support",
    description: "From registration to annual filings, our expert team handles everything, providing complete peace of mind",
  },
  {
    icon: Target,
    title: "Proactive Approach",
    description: "Built around your unique business needs, not a generic one-size-fits-all template",
  },
  {
    icon: TrendingUp,
    title: "Ownership & Growth",
    description: "We take complete ownership, building robust systems that support your sustainable long-term growth",
  },
];

const lovedByFeatures = [
  {
    icon: Puzzle,
    title: "Flexibility That Fits You",
    description: "Our agile team delivers bespoke compliance and governance solutions tailored to your unique business needs.",
  },
  {
    icon: Lock,
    title: "Cutting-Edge Technology & Security",
    description: "We harness next-gen tools and secure systems to boost your productivity and protect your data.",
  },
  {
    icon: FileCheck,
    title: "Process-Driven Excellence",
    description: "From complex documentation to intricate workflows, our team ensures every detail is handled with precision.",
  },
  {
    icon: Zap,
    title: "Customized for Every Business",
    description: "No two businesses are the same - that's why we adopt a 'one size fits one' approach, creating solutions just for you.",
  },
];

const services = [
  {
    icon: Building2,
    title: "Real Estate Services",
    description: "Property registrations, stamp duty compliance, land use approvals, and comprehensive real estate advisory.",
  },
  {
    icon: CheckSquare,
    title: "Legal Services",
    description: "Comprehensive legal advisory, contract drafting, agreement management, and dispute resolution.",
  },
  {
    icon: Shield,
    title: "Compliance Services",
    description: "End-to-end regulatory compliance including GST, ITR, factory, establishment, and labor compliance.",
  },
  {
    icon: TrendingUp,
    title: "Audit & Financial Services",
    description: "Company registrations, accounting services, statutory audits, tax planning, and financial consultancy.",
  },
];

useEffect(() => {
  if (!carouselApi) return;
  const onSelect = () => setCurrentIndex(carouselApi.selectedScrollSnap());
  carouselApi.on("select", onSelect);
  onSelect();
  return () => {
    carouselApi.off("select", onSelect);
  };
}, [carouselApi]);

useEffect(() => {
  if (!carouselApi) return;
  const interval = setInterval(() => {
    if (!isPaused) {
      carouselApi.scrollNext();
    }
  }, 4000);
  return () => clearInterval(interval);
}, [carouselApi, isPaused]);

return (
  <Layout>
    {/* Hero Section - Gradient Background */}
    <section className="relative pt-32 pb-24 px-4 overflow-hidden bg-gradient-to-br from-background via-background to-accent/5">
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] opacity-10" />
      
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-20 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-[hsl(var(--gold-glow))] opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-block animate-fade-in">
            <div className="bg-accent/10 border border-accent/30 rounded-full px-6 py-2 backdrop-blur-sm">
              <span className="text-sm font-medium text-accent flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Rooted in Southern India | Expanding PAN India
              </span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight font-display animate-fade-in-up">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-[hsl(var(--foreground))] via-[hsl(var(--foreground))] to-[hsl(var(--accent))]">
              The CheckList Co.
            </span>
            <span className="text-accent block mt-3 text-3xl md:text-4xl lg:text-5xl">Your compliance partner for every checklist</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            At The CheckList Co., we don't just tick boxes—we simplify your entire compliance journey. 
            We transform complex regulations into clear roadmaps, provide expert legal solutions, and ensure your business stays 100% compliant.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link to="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="font-semibold border-2 hover:border-accent hover:text-accent transition-all">
                Our Services
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Stats Section - Muted Background */}
    <section id="stats-section" className="py-16 bg-muted/50 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="flex justify-center mb-3">
                <div className="bg-accent/10 p-3 rounded-full group-hover:bg-accent/20 transition-colors">
                  {index === 0 && <TrendingUp className="h-6 w-6 text-accent" />}
                  {index === 1 && <Users className="h-6 w-6 text-accent" />}
                  {index === 2 && <Building2 className="h-6 w-6 text-accent" />}
                  {index === 3 && <Target className="h-6 w-6 text-accent" />}
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                {stat.key === "coverage" ? stat.value : `${counters[stat.key as keyof typeof counters]}${stat.suffix}`}
              </div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Who We Are Section - Clean Background */}
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Who We Are</h2>
          <p className="text-lg md:text-xl text-foreground leading-relaxed max-w-4xl mx-auto">
            At The CheckList Co., we are a team of passionate lawyers and compliance professionals with a single vision: 
            to simplify and streamline end-to-end compliance for businesses. Rooted in Southern India, our goal is to 
            expand nationwide, becoming the trusted partner for clarity, compliance, and confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-lg transition-all hover:scale-105">
            <CardContent className="pt-8 pb-8">
              <div className="flex items-start space-x-4">
                <div className="bg-accent/20 p-3 rounded-lg">
                  <CheckSquare className="h-8 w-8 text-accent flex-shrink-0" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3 text-primary">Our Mission</h3>
                  <p className="text-foreground leading-relaxed">
                    Deliver reliable, transparent, and cost-effective services, freeing businesses from compliance burdens so they can focus on growth and innovation.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-lg transition-all hover:scale-105">
            <CardContent className="pt-8 pb-8">
              <div className="flex items-start space-x-4">
                <div className="bg-accent/20 p-3 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-accent flex-shrink-0" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3 text-primary">Our Vision</h3>
                  <p className="text-foreground leading-relaxed">
                    Building India's most trusted compliance partner—empowering businesses through clarity, driving growth through legal confidence, and enabling companies to scale confidently.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>

    {/* Core Values Section - Accent Background */}
    <section className="py-24 px-4 bg-gradient-to-br from-accent/5 via-muted/30 to-accent/10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Our Core Values</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <Card key={index} className="border-accent/20 bg-card hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                <CardContent className="pt-10 pb-8 text-center">
                  <div className="bg-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-colors">
                    <IconComponent className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4 text-primary">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>

    {/* Why Choose Section - Clean Background */}
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Why Choose The CheckList Co?</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our unique approach brings clarity over chaos, guiding you with transparency and precision. 
            We craft personalized checklists and are deeply committed to deadlines, ensuring all statutory 
            requirements are met on time, every time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {whyChoose.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Card key={index} className="border-border hover:border-accent transition-all hover:shadow-xl group">
                <CardContent className="pt-8 pb-8">
                  <div className="bg-accent/10 w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                    <IconComponent className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-primary">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>

    {/* Services Section - Subtle Gradient Background */}
    <section className="py-20 px-4 bg-gradient-to-br from-muted/20 to-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-2">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive services across various domains to ensure your business remains compliant and operates smoothly
          </p>
        </div>

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative max-w-5xl mx-auto"
        >
          <Carousel setApi={setCarouselApi} opts={{ loop: true, align: "start" }}>
            <CarouselContent>
              {services.map((service, index) => {
                const ActiveIcon = service.icon;
                const isActive = index === currentIndex;
                return (
                  <CarouselItem key={service.title} className="md:basis-1/2 lg:basis-1/3">
                    <Card className={`border-border transition-all duration-300 ${isActive ? "border-accent shadow-lg" : "hover:border-accent"}`}>
                      <CardContent className="pt-8">
                        <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-accent/10 ${isActive ? "ring-2 ring-accent" : ""}`}>
                          <ActiveIcon className={`h-8 w-8 text-accent ${isActive ? "scale-110" : ""}`} />
                        </div>
                        <h3 className="text-xl font-semibold mb-3 text-primary text-center">{service.title}</h3>
                        <p className="text-muted-foreground mb-4 text-center">{service.description}</p>
                        <div className="text-center">
                          <Link to="/services" className="text-accent hover:underline font-medium inline-flex items-center">
                            Learn More <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="-left-6 md:-left-12" />
            <CarouselNext className="-right-6 md:-right-12" />
          </Carousel>
        </div>
      </div>
    </section>

    {/* Loved by Startups Section - Rich Accent Background */}
    <section className="py-24 px-4 bg-gradient-to-br from-accent/10 via-accent/5 to-muted/30 relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-10 blur-3xl" />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="bg-accent/20 border border-accent/40 rounded-full px-6 py-2 backdrop-blur-sm">
              <span className="text-sm font-semibold text-accent flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Trusted by 400+ Startups & Enterprises
              </span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Loved by Startups</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Our solutions are designed to give businesses a strong compliance foundation. 
            That's why over 400+ startups and enterprises trust us as their partner for growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {lovedByFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="border-accent/30 bg-background/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                <CardContent className="pt-8 pb-8">
                  <div className="bg-gradient-to-br from-accent/20 to-accent/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 group-hover:from-accent/30 group-hover:to-accent/20 transition-all">
                    <IconComponent className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-primary">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>

    {/* CTA Section - Gradient Background with Glows */}
    <section className="py-24 px-4 relative overflow-hidden bg-gradient-to-br from-background via-accent/5 to-background">
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--hero-gradient-start))] to-[hsl(var(--hero-gradient-end))] opacity-20" />
      <div className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-[hsl(var(--gold-glow))] opacity-20 blur-3xl" />
      
      <div className="container mx-auto max-w-4xl relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary">Ready to Simplify Your Compliance?</h2>
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Join hundreds of businesses that trust us with their compliance needs. Let's build a partnership that ensures your success.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105">
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/services">
            <Button size="lg" variant="outline" className="font-semibold border-2 hover:border-accent hover:text-accent transition-all">
              Explore Services
            </Button>
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);
};

export default Home;