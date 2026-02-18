import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2, 
  Users, 
  Building2, 
  FileText, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  Award,
  Briefcase,
  Smartphone,
  CreditCard,
  UserCheck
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
      <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden bg-gradient-to-br from-slate-50 to-white">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent z-0" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px] z-0" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 mb-6">
                <span className="flex h-2 w-2 rounded-full bg-teal-500" />
                <span className="text-xs font-bold tracking-wider text-teal-400 uppercase">Premium HR & Payroll Services</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display text-slate-900 mb-6 leading-tight">
                Revolutionizing <br />
                <span className="text-gradient">HR & Payroll Excellence</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                Streamline your workforce management with BondedWorks. We provide end-to-end automation and expert compliance support.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-gradient-brand text-white shadow-lg shadow-primary/25 h-14 px-8 text-base font-bold rounded-full hover:translate-y-[-2px] transition-all"
                >
                  Get Started Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="h-14 px-8 text-base font-bold rounded-full border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all"
                >
                  View Services
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-16"
            >
              <img 
                src="/images/bonded-logo-gold.png" 
                alt="BondedWorks Excellence" 
                className="max-w-[300px] md:max-w-[450px] mx-auto brightness-110 contrast-110 drop-shadow-2xl animate-float"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <StatsCard icon={<Users className="w-6 h-6" />} value={10} suffix="k+" label="Employees Managed" />
            <StatsCard icon={<Building2 className="w-6 h-6" />} value={500} suffix="+" label="Corporate Clients" />
            <StatsCard icon={<ShieldCheck className="w-6 h-6" />} value={100} suffix="%" label="Compliance Rate" />
            <StatsCard icon={<Award className="w-6 h-6" />} value={15} suffix="+" label="Years Experience" />
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-slate-50 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">World-Class Solutions</h2>
            <p className="text-lg text-slate-600">Precision-engineered services to scale your business effortlessly.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<CreditCard className="w-7 h-7" />} 
              title="Payroll Outsourcing" 
              description="Zero-error processing with automated tax filings and instant salary disbursements."
            />
            <ServiceCard 
              icon={<UserCheck className="w-7 h-7" />} 
              title="HR Management" 
              description="Strategic end-to-end human capital management from onboarding to exit."
            />
            <ServiceCard 
              icon={<ShieldCheck className="w-7 h-7" />} 
              title="Statutory Compliance" 
              description="Stay 100% compliant with PF, ESI, PT, and all labor law regulations globally."
            />
            <ServiceCard 
              icon={<Briefcase className="w-7 h-7" />} 
              title="Staffing Services" 
              description="On-demand access to premium talent across tech, finance, and operations."
            />
            <ServiceCard 
              icon={<Smartphone className="w-7 h-7" />} 
              title="Employee Self-Service" 
              description="Mobile-first portal for leaves, attendance, and instant document access."
            />
            <div className="bg-white p-8 rounded-2xl flex flex-col justify-center items-center text-center border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <h4 className="text-xl font-bold text-slate-900 mb-2">Custom Requirements?</h4>
              <p className="text-slate-600 mb-6 font-medium">We build solutions that adapt to your unique workflow.</p>
              <Button variant="outline" className="border-primary/20 hover:bg-primary/5 text-primary font-bold rounded-full">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* MARKET LEADERS SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-4">Trusted Market Leaders</h2>
            <p className="text-lg text-slate-600">Leading enterprises trust BondedWorks for their HR and payroll excellence.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {[
              { src: "https://images.velog.io/images/cromacampus2019/profile/13648330-c3ed-47f1-9031-f80aa83b8b4a/Croma-Campus-Social-Media-Work%20(1).png", alt: "Croma Campus" },
              { src: "https://static.wixstatic.com/media/ca476c_9535369b0e4e490b86fdc760eb993ccf~mv2.jpg", alt: "ABGyan Overseas" },
              { src: "https://yt3.googleusercontent.com/rPf2xMdTh4GbNpWCnKAUFHtJRuGEBC6w7JegQeWGkQo9BxHbLt7vI206YwBdtIAAzeqRR2mHe6g=s900-c-k-c0x00ffffff-no-rj", alt: "TechPratham" },
              { src: "https://xapotechsystems.com/images/xpotechsysytem.png", alt: "XepoTech" },
              { src: "/images/promien.png", alt: "Promien Services" },
              { src: "/images/pradyumna.png", alt: "Pradyumna Info Tech" }
            ].map((logo, idx) => (
              <div key={idx} className="h-40 flex items-center justify-center p-2 bg-slate-50 rounded-xl border border-slate-100 transition-all overflow-hidden group hover:bg-white hover:shadow-md">
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="max-h-full w-full object-contain transition-transform duration-300 group-hover:scale-110" 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://placehold.jp/24/64748b/ffffff/200x80.png?text=${logo.alt.split(' ')[0]}`;
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section id="partners" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              {[
                { src: "/images/keka.png", alt: "Keka" },
                { src: "/images/zoho.png", alt: "Zoho" },
                { src: "/images/mynd.png", alt: "MYND" },
                { src: "/images/greythr.png", alt: "greytHR" }
              ].map((partner, idx) => (
                <div key={idx} className="h-48 flex items-center justify-center p-2 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all">
                  <img 
                    src={partner.src} 
                    alt={partner.alt} 
                    className="max-h-full w-full object-contain" 
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://placehold.jp/24/0d9488/ffffff/200x80.png?text=${partner.alt}`;
                    }}
                  />
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-slate-900 mb-6">Our HRMS Partners</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                We collaborate with leading HR technology partners to deliver a seamless service ecosystem for our clients.
              </p>
              <Button 
                variant="outline"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="h-12 px-6 rounded-lg border-2 hover:bg-white text-slate-700 font-bold flex items-center gap-2 group"
              >
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                How it works
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* GROWTH SECTION */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-12">
            We're ready to grow <span className="text-gradient">your business...</span>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-16 items-start text-left">
            <div className="space-y-12">
              <FeatureItem title="Unmatched Accuracy" desc="Automated systems ensuring error-free payroll processing." />
              <FeatureItem title="Zero Penalty Guarantee" desc="Absolute compliance with all statutory regulations." />
              <FeatureItem title="Strategic Staffing" desc="Find the perfect fit for your organization with our expert recruitment." />
            </div>
            <div className="space-y-12">
              <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-6 italic text-slate-200">
                  "Partnering with BondedWorks transformed our HR operations. Administrative overhead dropped by 40% while compliance hit 100%."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center font-bold text-lg text-primary border border-primary/30">S</div>
                  <div>
                    <div className="font-bold text-white">Sarah Jenkins</div>
                    <div className="text-primary text-sm font-bold">VP of Operations, TechCorp</div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800 p-8 rounded-3xl border border-slate-700 shadow-2xl">
                <blockquote className="text-xl md:text-2xl font-medium leading-relaxed mb-6 italic text-slate-200">
                  "The automation provided by BondedWorks has been a game-changer. Accuracy is flawless, and the support is world-class."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center font-bold text-lg text-secondary border border-secondary/30">R</div>
                  <div>
                    <div className="font-bold text-white">Rajesh Kumar</div>
                    <div className="text-secondary text-sm font-bold">Director of HR, Global Solutions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-slate-50 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div>
              <h2 className="text-4xl font-bold font-display text-slate-900 mb-6">Ready to Streamline?</h2>
              <p className="text-lg text-slate-600 mb-8 font-medium">
                Get a customized quote for your business. Our team of experts will analyze your requirements and propose the best solution.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Free Consultation", desc: "No-obligation discussion about your current challenges." },
                  { title: "Custom Implementation", desc: "Tailored setup that fits your specific business workflows." },
                  { title: "Seamless Migration", desc: "We handle the data transfer from your existing systems." }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-1">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div ref={contactRef} className="bg-white p-2 rounded-3xl shadow-xl border border-slate-100">
              <div className="bg-white rounded-2xl p-8">
                <ContactForm />
              </div>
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
      <div className="text-sm font-medium text-slate-500 mt-1 uppercase tracking-wider">{label}</div>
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
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-slate-900 mb-4 font-display tracking-tight">{title}</h3>
      <p className="text-slate-600 leading-relaxed font-medium">{description}</p>
    </motion.div>
  );
}

function FeatureItem({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
        <CheckCircle2 className="w-5 h-5 text-primary" />
      </div>
      <div>
        <h4 className="font-bold text-white mb-1 text-xl">{title}</h4>
        <p className="text-slate-300 font-medium">{desc}</p>
      </div>
    </div>
  );
}
