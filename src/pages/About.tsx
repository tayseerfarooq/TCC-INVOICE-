// import { Card, CardContent } from "@/components/ui/card";
// import { Shield, Users, Target, Heart, CheckCircle2, TrendingUp } from "lucide-react";
// import Layout from "@/components/Layout";
// import PageHero from "@/components/PageHero";

// const About = () => {
//   const values = [
//     {
//       icon: Shield,
//       title: "Confidentiality",
//       description: "Your sensitive business information is always protected with the highest standards of security.",
//     },
//     {
//       icon: CheckCircle2,
//       title: "Confidence",
//       description: "Trust in our proven compliance expertise and track record of success.",
//     },
//     {
//       icon: Users,
//       title: "Client-first",
//       description: "Your success is our top priority. We build lasting partnerships, not just transactions.",
//     },
//     {
//       icon: Target,
//       title: "Precision",
//       description: "We deliver accurate, deadline-driven compliance solutions every time.",
//     },
//   ];

//   const whyBetter = [
//     {
//       title: "Proactive Approach",
//       description: "Built around your business, not a one-size-fits-all template. We anticipate issues before they arise.",
//     },
//     {
//       title: "Ownership & Growth",
//       description: "We take complete ownership, building systems that support your long-term growth and scalability.",
//     },
//     {
//       title: "Industry Expertise",
//       description: "Practical, industry-specific solutions combining legal precision with operational clarity.",
//     },
//     {
//       title: "End-to-End Support",
//       description: "From registration to annual filings, we handle everything so you can focus on your business.",
//     },
//   ];

//   return (
//     <Layout>
//       <PageHero
//         title="Who We Are"
//         subtitle="Simplifying compliance for businesses across India"
//         imageUrl="/placeholder.svg"
//         kicker="About"
//         toneStartHsl="220 45% 12%"
//         toneEndHsl="220 30% 20%"
//       />

//       {/* Story Section */}
//       <section className="py-16 px-4 bg-muted">
//         <div className="container mx-auto max-w-4xl">
//           <h2 className="text-3xl font-bold text-primary mb-8">Our Story</h2>
//           <div className="space-y-4 text-lg text-foreground">
//             <p>
//               At The Checklist Co., we are a team of passionate lawyers and compliance professionals with a single vision: 
//               to simplify and streamline end-to-end compliance for businesses.
//             </p>
//             <p>
//               Rooted in Southern India, our goal is to expand nationwide, becoming the trusted partner for clarity, 
//               compliance, and confidence. We don't just tick boxes—we simplify your entire compliance journey.
//             </p>
//             <p>
//               Our unique approach brings clarity over chaos, guiding you with transparency and precision. We craft 
//               personalized checklists and are deeply committed to deadlines, ensuring all statutory requirements are 
//               met on time, every time.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Mission & Vision */}
//       <section className="py-20 px-4">
//         <div className="container mx-auto">
//           <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//             <Card className="border-accent/30 bg-accent/5">
//               <CardContent className="pt-8">
//                 <div className="flex items-start space-x-4">
//                   <div className="bg-accent/10 w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <Target className="h-7 w-7 text-accent" />
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-semibold mb-3 text-primary">Our Mission</h3>
//                     <p className="text-foreground">
//                       Deliver reliable, transparent, and cost-effective services, freeing businesses from compliance 
//                       burdens so they can focus on growth and innovation.
//                     </p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="border-accent/30 bg-accent/5">
//               <CardContent className="pt-8">
//                 <div className="flex items-start space-x-4">
//                   <div className="bg-accent/10 w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0">
//                     <TrendingUp className="h-7 w-7 text-accent" />
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-semibold mb-3 text-primary">Our Vision</h3>
//                     <p className="text-foreground">
//                       To become India's most trusted compliance partner, expanding from Southern India to serve 
//                       businesses nationwide with unmatched expertise and dedication.
//                     </p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* Values Section */}
//       <section className="py-20 px-4 bg-muted">
//         <div className="container mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-primary mb-4">Our Core Values</h2>
//             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//               The principles that guide everything we do
//             </p>
//           </div>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {values.map((value, index) => (
//               <Card key={index} className="border-border text-center">
//                 <CardContent className="pt-8">
//                   <div className="bg-accent/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-6">
//                     <value.icon className="h-8 w-8 text-accent" />
//                   </div>
//                   <h3 className="text-xl font-semibold mb-3 text-primary">{value.title}</h3>
//                   <p className="text-muted-foreground">{value.description}</p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why We Are Better */}
//       <section className="py-20 px-4">
//         <div className="container mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-primary mb-4">Why We Are Better</h2>
//             <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
//               We go beyond basic consulting, becoming your proactive compliance partner. Our practical, 
//               industry-specific solutions prevent issues before they arise, combining legal precision with 
//               operational clarity.
//             </p>
//           </div>
//           <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//             {whyBetter.map((item, index) => (
//               <Card key={index} className="border-border">
//                 <CardContent className="pt-8">
//                   <div className="flex items-start space-x-4">
//                     <CheckCircle2 className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
//                     <div>
//                       <h3 className="text-xl font-semibold mb-2 text-primary">{item.title}</h3>
//                       <p className="text-muted-foreground">{item.description}</p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default About;

// ------------------------

// import { Card, CardContent } from "@/components/ui/card";
// import { Shield, Users, Target, CheckCircle2, TrendingUp, FileCheck, Bell, Search, UserCheck, Activity, BarChart3 } from "lucide-react";
// import Layout from "@/components/Layout";

// const About = () => {
//   const values = [
//     {
//       icon: Shield,
//       title: "Confidentiality",
//       description: "Your sensitive business information is always protected with the highest standards of security.",
//     },
//     {
//       icon: CheckCircle2,
//       title: "Confidence",
//       description: "Trust in our proven compliance expertise and track record of success.",
//     },
//     {
//       icon: Users,
//       title: "Client-first",
//       description: "Your success is our top priority. We build lasting partnerships, not just transactions.",
//     },
//     {
//       icon: Target,
//       title: "Precision",
//       description: "We deliver accurate, deadline-driven compliance solutions every time.",
//     },
//   ];

//   const whyBetter = [
//     {
//       title: "Proactive Approach",
//       description: "Built around your business, not a one-size-fits-all template. We anticipate issues before they arise.",
//     },
//     {
//       title: "Ownership & Growth",
//       description: "We take complete ownership, building systems that support your long-term growth and scalability.",
//     },
//     {
//       title: "Industry Expertise",
//       description: "Practical, industry-specific solutions combining legal precision with operational clarity.",
//     },
//     {
//       title: "End-to-End Support",
//       description: "From registration to annual filings, we handle everything so you can focus on your business.",
//     },
//   ];

//   const approachSteps = [
//     {
//       number: "01",
//       icon: FileCheck,
//       title: "Requirement Gathering",
//       subtitle: "(Manual/Automated)",
//       description: "We begin by collecting and documenting client needs and expectations for a project or system, covering both functional and non-functional aspects, constraints, and objectives."
//     },
//     {
//       number: "02",
//       icon: Bell,
//       title: "Client Acknowledgment & Tracking",
//       subtitle: "",
//       description: "We promptly acknowledge client requests or inquiries and ensure their progress is tracked at every stage until resolution or closure."
//     },
//     {
//       number: "03",
//       icon: Search,
//       title: "Document Review",
//       subtitle: "",
//       description: "All documents are carefully reviewed and analyzed to confirm accuracy, completeness, and compliance with established requirements."
//     },
//     {
//       number: "04",
//       icon: UserCheck,
//       title: "Task Assignment",
//       subtitle: "(Online/Offline)",
//       description: "Tasks are assigned to the right team or individual based on skills, availability, and proximity to the task location, ensuring efficient execution."
//     },
//     {
//       number: "05",
//       icon: Activity,
//       title: "Progress Monitoring",
//       subtitle: "",
//       description: "We continuously track and update the status of tasks to make sure they are completed on schedule and within budget."
//     },
//     {
//       number: "06",
//       icon: BarChart3,
//       title: "Compliance Analysis",
//       subtitle: "",
//       description: "Through data analysis and metrics, we evaluate compliance with internal policies, industry standards, and legal regulations."
//     }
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
//             <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">Who We Are</h1>
//             <p className="text-xl text-muted-foreground">
//               Simplifying compliance for businesses across India
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Who We Are - Main Content */}
//       <section className="py-20 px-4 bg-background">
//         <div className="container mx-auto max-w-5xl">
//           <div className="bg-gradient-to-br from-accent/5 to-accent/10 rounded-2xl p-8 md:p-12 border border-accent/20">
//             <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Who We Are</h2>
//             <div className="space-y-6 text-lg text-foreground leading-relaxed">
//               <p>
//                 At The Checklist Co., we specialize in simplifying compliance for businesses across India. Our team of 
//                 experienced lawyers and compliance professionals is committed to delivering end-to-end statutory and 
//                 regulatory solutions with precision, transparency, and timeliness.
//               </p>
//               <p>
//                 We help organizations navigate complex frameworks with clarity, ensuring all requirements are met 
//                 efficiently and without delay. More than a service provider, we position ourselves as a trusted 
//                 partner—working alongside businesses to safeguard their operations, strengthen governance, and create 
//                 long-term compliance confidence.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Mission & Vision */}
//       <section className="py-20 px-4 bg-muted/30">
//         <div className="container mx-auto">
//           <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//             <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-xl transition-all hover:scale-105">
//               <CardContent className="pt-8 pb-8">
//                 <div className="flex items-start space-x-4">
//                   <div className="bg-accent/20 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
//                     <Target className="h-8 w-8 text-accent" />
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-semibold mb-4 text-primary">Our Mission</h3>
//                     <p className="text-foreground leading-relaxed">
//                       Deliver reliable, transparent, and cost-effective services, freeing businesses from compliance 
//                       burdens so they can focus on growth and innovation.
//                     </p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-xl transition-all hover:scale-105">
//               <CardContent className="pt-8 pb-8">
//                 <div className="flex items-start space-x-4">
//                   <div className="bg-accent/20 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
//                     <TrendingUp className="h-8 w-8 text-accent" />
//                   </div>
//                   <div>
//                     <h3 className="text-2xl font-semibold mb-4 text-primary">Our Vision</h3>
//                     <p className="text-foreground leading-relaxed">
//                       To become India's most trusted compliance partner, expanding from Southern India to serve 
//                       businesses nationwide with unmatched expertise and dedication.
//                     </p>
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>
//         </div>
//       </section>

//       {/* Values Section */}
//       <section className="py-20 px-4 bg-background">
//         <div className="container mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-primary mb-4">Our Core Values</h2>
//             <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//               The principles that guide everything we do
//             </p>
//           </div>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
//             {values.map((value, index) => (
//               <Card key={index} className="border-border hover:border-accent transition-all hover:shadow-xl group">
//                 <CardContent className="pt-8 pb-8 text-center">
//                   <div className="bg-accent/10 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-accent/20 transition-colors">
//                     <value.icon className="h-8 w-8 text-accent" />
//                   </div>
//                   <h3 className="text-xl font-semibold mb-3 text-primary">{value.title}</h3>
//                   <p className="text-muted-foreground leading-relaxed">{value.description}</p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Our Approach Section */}
//       <section className="py-20 px-4 bg-gradient-to-br from-accent/5 via-muted/30 to-accent/10">
//         <div className="container mx-auto max-w-6xl">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Approach to Organization</h2>
//             <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
//               A systematic, step-by-step process that ensures nothing falls through the cracks
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {approachSteps.map((step, index) => (
//               <Card key={index} className="border-accent/30 bg-background hover:shadow-xl transition-all duration-300 hover:scale-105 group relative overflow-hidden">
//                 <div className="absolute top-0 right-0 text-[120px] font-bold text-accent/5 leading-none pr-4 pt-2">
//                   {step.number}
//                 </div>
//                 <CardContent className="pt-8 pb-8 relative z-10">
//                   <div className="flex items-start space-x-4 mb-4">
//                     <div className="bg-accent/10 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
//                       <step.icon className="h-7 w-7 text-accent" />
//                     </div>
//                     <div className="flex-1">
//                       <div className="text-sm font-bold text-accent mb-1">{step.number}</div>
//                       <h3 className="text-xl font-semibold text-primary leading-tight">
//                         {step.title}
//                         {step.subtitle && <span className="block text-base text-muted-foreground font-normal mt-1">{step.subtitle}</span>}
//                       </h3>
//                     </div>
//                   </div>
//                   <p className="text-muted-foreground leading-relaxed">{step.description}</p>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Why We Are Better */}
//       <section className="py-20 px-4 bg-background">
//         <div className="container mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl font-bold text-primary mb-4">Why We Are Better</h2>
//             <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
//               We go beyond basic consulting, becoming your proactive compliance partner. Our practical, 
//               industry-specific solutions prevent issues before they arise, combining legal precision with 
//               operational clarity.
//             </p>
//           </div>
//           <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//             {whyBetter.map((item, index) => (
//               <Card key={index} className="border-border hover:border-accent transition-all hover:shadow-lg group">
//                 <CardContent className="pt-8 pb-8">
//                   <div className="flex items-start space-x-4">
//                     <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
//                       <CheckCircle2 className="h-6 w-6 text-accent" />
//                     </div>
//                     <div>
//                       <h3 className="text-xl font-semibold mb-3 text-primary">{item.title}</h3>
//                       <p className="text-muted-foreground leading-relaxed">{item.description}</p>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default About;




import { Card, CardContent } from "@/components/ui/card";
import { Target, CheckCircle2, TrendingUp, FileCheck, Bell, Search, UserCheck, Activity, BarChart3 } from "lucide-react";
import Layout from "@/components/Layout";

const About = () => {
  const whyBetter = [
    {
      title: "Proactive Approach",
      description: "Built around your business, not a one-size-fits-all template. We anticipate issues before they arise.",
    },
    {
      title: "Ownership & Growth",
      description: "We take complete ownership, building systems that support your long-term growth and scalability.",
    },
    {
      title: "Industry Expertise",
      description: "Practical, industry-specific solutions combining legal precision with operational clarity.",
    },
    {
      title: "End-to-End Support",
      description: "From registration to annual filings, we handle everything so you can focus on your business.",
    },
  ];

  const approachSteps = [
    {
      number: "01",
      icon: FileCheck,
      title: "Requirement Gathering",
      subtitle: "(Manual/Automated)",
      description: "We begin by collecting and documenting client needs and expectations for a project or system, covering both functional and non-functional aspects, constraints, and objectives."
    },
    {
      number: "02",
      icon: Bell,
      title: "Client Acknowledgment & Tracking",
      subtitle: "",
      description: "We promptly acknowledge client requests or inquiries and ensure their progress is tracked at every stage until resolution or closure."
    },
    {
      number: "03",
      icon: Search,
      title: "Document Review",
      subtitle: "",
      description: "All documents are carefully reviewed and analyzed to confirm accuracy, completeness, and compliance with established requirements."
    },
    {
      number: "04",
      icon: UserCheck,
      title: "Task Assignment",
      subtitle: "(Online/Offline)",
      description: "Tasks are assigned to the right team or individual based on skills, availability, and proximity to the task location, ensuring efficient execution."
    },
    {
      number: "05",
      icon: Activity,
      title: "Progress Monitoring",
      subtitle: "",
      description: "We continuously track and update the status of tasks to make sure they are completed on schedule and within budget."
    },
    {
      number: "06",
      icon: BarChart3,
      title: "Compliance Analysis",
      subtitle: "",
      description: "Through data analysis and metrics, we evaluate compliance with internal policies, industry standards, and legal regulations."
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden bg-gradient-to-br from-background via-muted/30 to-accent/10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50" />
        <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-accent/20 opacity-30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent/20 opacity-30 blur-3xl" />
        
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">Who We Are</h1>
            <p className="text-xl text-muted-foreground">
              Simplifying compliance for businesses across India
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are - Main Content */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-gradient-to-br from-accent/5 to-accent/10 rounded-2xl p-8 md:p-12 border border-accent/20">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Who We Are</h2>
            <div className="space-y-6 text-lg text-foreground leading-relaxed">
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

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-accent/20 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Target className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-4 text-primary">Our Mission</h3>
                    <p className="text-foreground leading-relaxed">
                      Deliver reliable, transparent, and cost-effective services, freeing businesses from compliance 
                      burdens so they can focus on growth and innovation.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent/30 bg-gradient-to-br from-accent/5 to-accent/10 hover:shadow-xl transition-all hover:scale-105">
              <CardContent className="pt-8 pb-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-accent/20 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-4 text-primary">Our Vision</h3>
                    <p className="text-foreground leading-relaxed">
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

      {/* Our Approach Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-accent/5 via-muted/30 to-accent/10">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Approach to Organization</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A systematic, step-by-step process that ensures nothing falls through the cracks
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {approachSteps.map((step, index) => (
              <Card key={index} className="border-accent/30 bg-background hover:shadow-xl transition-all duration-300 hover:scale-105 group relative overflow-hidden">
                <div className="absolute top-0 right-0 text-[120px] font-bold text-accent/5 leading-none pr-4 pt-2">
                  {step.number}
                </div>
                <CardContent className="pt-8 pb-8 relative z-10">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="bg-accent/10 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <step.icon className="h-7 w-7 text-accent" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold text-accent mb-1">{step.number}</div>
                      <h3 className="text-xl font-semibold text-primary leading-tight">
                        {step.title}
                        {step.subtitle && <span className="block text-base text-muted-foreground font-normal mt-1">{step.subtitle}</span>}
                      </h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Are Better */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Why We Are Better</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We go beyond basic consulting, becoming your proactive compliance partner. Our practical, 
              industry-specific solutions prevent issues before they arise, combining legal precision with 
              operational clarity.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {whyBetter.map((item, index) => (
              <Card key={index} className="border-border hover:border-accent transition-all hover:shadow-lg group">
                <CardContent className="pt-8 pb-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                      <CheckCircle2 className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3 text-primary">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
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