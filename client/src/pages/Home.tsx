import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { 
  CheckCircle2, 
  Users, 
  Building2, 
  FileText, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  Award,
  Clock,
  Briefcase,
  MessageSquare,
  Phone
} from "lucide-react";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

function CountUp({ end, suffix = "" }: { end: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [inView, end]);

  return <span ref={ref} className="font-bold text-4xl md:text-5xl text-gradient">{count}{suffix}</span>;
}

export default function Home() {
  const [contactRef, inViewContact] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-12 lg:pt-48 lg:pb-20 overflow-hidden bg-gradient-to-br from-slate-50 to-white">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="max-w-2xl"
            >
              <h1 className="text-4xl md:text-6xl font-bold font-display leading-[1.1] mb-6 text-slate-900">
                Accuracy, Compliance, & <span className="text-gradient">Automation</span> for Your Business
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
                Streamline your HR and Payroll processes with our enterprise-grade outsourcing solutions. We handle the complexities so you can focus on growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="h-14 px-8 text-lg rounded-full bg-gradient-brand shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all"
                >
                  Request a Demo
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="outline"
                      className="h-14 px-8 text-lg rounded-full border-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2"
                    >
                      <Phone className="w-5 h-5 text-primary" />
                      Talk to an Expert
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="bg-slate-800 border-slate-700 text-slate-200 w-48 mt-2">
                    <DropdownMenuItem asChild className="hover:bg-slate-700 focus:bg-slate-700 cursor-pointer">
                      <a href="tel:9873996785" className="flex items-center gap-2 w-full p-3">
                        <Phone className="w-4 h-4 text-teal-400" />
                        <span className="font-medium">Call Now</span>
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="hover:bg-slate-700 focus:bg-slate-700 cursor-pointer">
                      <a href="https://wa.me/919873996785" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-full p-3">
                        <MessageSquare className="w-4 h-4 text-green-400" />
                        <span className="font-medium">WhatsApp</span>
                      </a>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative hidden lg:block"
            >
              {/* Logo with Amazing Glass Layer Effect in Hero Section */}
              <div className="relative z-10 flex justify-center group">
                <div className="relative transform transition-all duration-1000 hover:scale-110">
                  {/* Multiple Glass Layers for Depth */}
                  <div className="absolute inset-[-15%] bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)] -rotate-6 -z-20 group-hover:rotate-0 group-hover:inset-[-20%] transition-all duration-1000"></div>
                  <div className="absolute inset-[-8%] bg-gradient-to-br from-white/20 to-transparent backdrop-blur-md rounded-3xl border border-white/30 shadow-2xl rotate-3 -z-10 group-hover:rotate-0 transition-all duration-700 delay-75"></div>
                  
                  {/* The main logo with specialized shadow */}
                  <div className="relative z-10 p-4">
                    <img 
                      src="/images/bonded-logo-glow-transparent.png" 
                      alt="BondedWorks Logo" 
                      className="w-full max-w-[280px] h-auto drop-shadow-[0_10px_30px_rgba(234,179,8,0.4)] group-hover:scale-105 transition-transform duration-1000"
                    />
                  </div>
                  
                  {/* Floating particles/glows around the logo */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-teal-400/20 rounded-full blur-xl animate-pulse"></div>
                  <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-emerald-400/20 rounded-full blur-xl animate-pulse delay-700"></div>
                  
                  {/* Deep ambient glow */}
                  <div className="absolute inset-[-20%] bg-gradient-to-r from-teal-500/20 to-emerald-500/20 rounded-full blur-[80px] -z-30 opacity-50 group-hover:opacity-80 transition-opacity duration-1000"></div>
                </div>
              </div>

              {/* Decorative elements behind */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-to-br from-teal-500/20 via-primary/10 to-emerald-500/20 rounded-full -z-10 blur-[120px] animate-pulse"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatsCard icon={<Clock className="w-6 h-6" />} value={7} suffix="+" label="Years Experience" />
            <StatsCard icon={<Briefcase className="w-6 h-6" />} value={100} suffix="+" label="Enterprise Clients" />
            <StatsCard icon={<FileText className="w-6 h-6" />} value={100} suffix="k+" label="Payrolls/Month" />
            <StatsCard icon={<Award className="w-6 h-6" />} value={99} suffix="%" label="Client Retention" />
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">Comprehensive HR Solutions</h2>
            <p className="text-lg text-slate-600">We provide end-to-end services designed to optimize your workforce management and ensure absolute compliance.</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <ServiceCard 
              icon={<TrendingUp />} 
              title="Payroll Outsourcing" 
              description="End-to-end automated payroll processing with 100% accuracy. We handle calculations, tax deductions, disbursements, and more to save your time and effort."
            />
            <ServiceCard 
              icon={<Users />} 
              title="HR Management" 
              description="Complete lifecycle management from onboarding to separation, ensuring a seamless employee experience."
            />
            <ServiceCard 
              icon={<ShieldCheck />} 
              title="Statutory Compliance" 
              description="Navigate complex labor laws with ease. We ensure your business remains compliant with all local regulations."
            />
            <ServiceCard 
              icon={<FileText />} 
              title="Staffing Services" 
              description="Strategic talent acquisition to help you find the right people for permanent and temporary roles."
            />
            <ServiceCard 
              icon={<Award />} 
              title="Employee Self-Service" 
              description="Empower your workforce with a modern portal for payslips, leave management, and tax declarations."
            />
          </motion.div>
        </div>
      </section>

      {/* MARKET LEADERS SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">Trusted Market Leaders</h2>
            <p className="text-lg text-slate-600">Leading enterprises across various sectors trust BondedWorks for their HR and payroll excellence.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            <div className="h-40 flex items-center justify-center p-2 bg-slate-50 rounded-xl border border-slate-100 transition-all overflow-hidden group">
              <img 
                src="https://images.velog.io/images/cromacampus2019/profile/13648330-c3ed-47f1-9031-f80aa83b8b4a/Croma-Campus-Social-Media-Work%20(1).png" 
                alt="Croma Campus" 
                className="max-h-full w-full object-contain transition-transform duration-300 group-hover:scale-110" 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.jp/24/64748b/ffffff/200x80.png?text=Croma+Campus";
                }}
              />
            </div>
            <div className="h-40 flex items-center justify-center p-2 bg-slate-50 rounded-xl border border-slate-100 transition-all overflow-hidden group">
              <img 
                src="https://static.wixstatic.com/media/ca476c_9535369b0e4e490b86fdc760eb993ccf~mv2.jpg" 
                alt="ABGyan Overseas" 
                className="max-h-full w-full object-contain transition-transform duration-300 group-hover:scale-110" 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.jp/24/64748b/ffffff/200x80.png?text=ABGyan";
                }}
              />
            </div>
            <div className="h-40 flex items-center justify-center p-2 bg-slate-50 rounded-xl border border-slate-100 transition-all overflow-hidden group">
              <img 
                src="https://yt3.googleusercontent.com/rPf2xMdTh4GbNpWCnKAUFHtJRuGEBC6w7JegQeWGkQo9BxHbLt7vI206YwBdtIAAzeqRR2mHe6g=s900-c-k-c0x00ffffff-no-rj" 
                alt="TechPratham" 
                className="max-h-full w-full object-contain transition-transform duration-300 group-hover:scale-110" 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.jp/24/64748b/ffffff/200x80.png?text=TechPratham";
                }}
              />
            </div>
            <div className="h-40 flex items-center justify-center p-2 bg-slate-50 rounded-xl border border-slate-100 transition-all overflow-hidden group">
              <img 
                src="https://xapotechsystems.com/images/xpotechsysytem.png" 
                alt="XepoTech" 
                className="max-h-full w-full object-contain transition-transform duration-300 group-hover:scale-110" 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.jp/24/64748b/ffffff/200x80.png?text=XepoTech";
                }}
              />
            </div>
            <div className="h-40 flex items-center justify-center p-2 bg-slate-50 rounded-xl border border-slate-100 transition-all overflow-hidden group">
              <img 
                src="/images/promien.png" 
                alt="Promien Services" 
                className="max-h-full w-full object-contain transition-transform duration-300 group-hover:scale-110" 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.jp/24/64748b/ffffff/200x80.png?text=Promien";
                }}
              />
            </div>
            <div className="h-40 flex items-center justify-center p-2 bg-slate-50 rounded-xl border border-slate-100 transition-all overflow-hidden group">
              <img 
                src="/images/pradyumna.png" 
                alt="Pradyumna Info Tech" 
                className="max-h-full w-full object-contain transition-transform duration-300 group-hover:scale-110" 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.jp/24/64748b/ffffff/200x80.png?text=Pradyumna";
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section id="partners" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="h-48 flex items-center justify-center p-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <img 
                src="/images/keka.png" 
                alt="Keka" 
                className="max-h-full w-full object-contain" 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.jp/24/0d9488/ffffff/200x80.png?text=Keka";
                }}
              />
            </div>
            <div className="h-48 flex items-center justify-center p-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <img 
                src="/images/zoho.png" 
                alt="Zoho" 
                className="max-h-full w-full object-contain" 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.jp/24/0d9488/ffffff/200x80.png?text=Zoho";
                }}
              />
            </div>
            <div className="h-48 flex items-center justify-center p-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <img 
                src="/images/logo-mynd.png" 
                alt="MYND" 
                className="max-h-[60%] w-[60%] object-contain" 
              />
            </div>
            <div className="h-48 flex items-center justify-center p-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <img 
                src="/images/greythr.png" 
                alt="greytHR" 
                className="max-h-full w-full object-contain" 
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.jp/24/0d9488/ffffff/200x80.png?text=greytHR";
                }}
              />
            </div>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-6">Our HRMS Partners</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                We are proud to collaborate with leading HR technology and industry partners who strengthen our service ecosystem. Together, we deliver seamless HR, payroll, and compliance excellence for our clients.
              </p>
              <Button 
                variant="outline"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="h-12 px-6 rounded-lg border-2 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-2 group"
              >
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                How it works
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US SECTION */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-12 text-gradient">
            We're ready to grow your business...
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center text-left">
            <div>
              <div className="space-y-8">
                <FeatureItem 
                  title="Unmatched Accuracy" 
                  desc="Our automated systems and expert review process ensure zero-error payroll processing."
                />
                <FeatureItem 
                  title="Zero penalties" 
                  desc="We ensure 100% compliance with all statutory regulations to avoid any legal penalties."
                />
                <FeatureItem 
                  title="Payroll & Compliance Specialists" 
                  desc="Our team of experts handles everything from tax filings to labor law adherence."
                />
                <FeatureItem 
                  title="High-Quality Talent Acquisition" 
                  desc="Strategic staffing solutions to find the perfect fit for your organization."
                />
                <FeatureItem 
                  title="Data Security" 
                  desc="Enterprise-grade security protocols to protect your sensitive employee and financial data."
                />
                <FeatureItem 
                  title="Dedicated Support" 
                  desc="A dedicated account manager for your business to resolve queries instantly."
                />
              </div>
            </div>
            <div className="relative space-y-12">
              <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-6 italic text-slate-200">
                  "Partnering with BondedWorks transformed our HR operations. We reduced our administrative overhead by 40% and improved compliance significantly."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center font-bold text-lg text-teal-400">S</div>
                  <div>
                    <div className="font-bold text-white">Sarah Jenkins</div>
                    <div className="text-teal-400 text-sm">VP of Operations, TechCorp</div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-6 italic text-slate-200">
                  "The automation provided by BondedWorks has been a game-changer for our payroll. Accuracy is 100%, and the support team is always available when we need them."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center font-bold text-lg text-teal-400">R</div>
                  <div>
                    <div className="font-bold text-white">Rajesh Kumar</div>
                    <div className="text-teal-400 text-sm">Director of HR, Global Solutions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <h2 className="text-4xl font-bold font-display text-slate-900 mb-6">Ready to streamline your HR?</h2>
              <p className="text-lg text-slate-600 mb-8">
                Get a customized quote for your business. Our team of experts will analyze your requirements and propose the best solution.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-1">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Free Consultation</h4>
                    <p className="text-slate-600">No obligation discussion about your current challenges.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-1">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Custom Implementation</h4>
                    <p className="text-slate-600">Tailored setup that fits your specific business workflows.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-1">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Seamless Migration</h4>
                    <p className="text-slate-600">We handle the data transfer from your existing systems.</p>
                  </div>
                </div>
              </div>
            </div>

            <div ref={contactRef}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function StatsCard({ icon, value, suffix, label }: { icon: React.ReactNode, value: number, suffix: string, label: string }) {
  return (
    <div className="flex flex-col items-center text-center p-4">
      <div className="mb-3 text-primary bg-primary/5 p-3 rounded-full">{icon}</div>
      <CountUp end={value} suffix={suffix} />
      <div className="text-sm font-medium text-slate-500 mt-1">{label}</div>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      variants={fadeIn}
      className="bg-white p-8 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300 group"
    >
      <div className="h-14 w-14 rounded-xl bg-gradient-brand flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/25">
        <div className="w-7 h-7">{icon}</div>
      </div>
      <h3 className="text-xl font-bold font-display text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
      <div className="mt-6 flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
        Learn more <ArrowRight className="w-4 h-4 ml-1" />
      </div>
    </motion.div>
  );
}

function FeatureItem({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="h-6 w-6 rounded-full bg-teal-500/20 flex items-center justify-center mt-1 shrink-0">
        <div className="h-2.5 w-2.5 rounded-full bg-teal-400"></div>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-1">{title}</h4>
        <p className="text-slate-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
