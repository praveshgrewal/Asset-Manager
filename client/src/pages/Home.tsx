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
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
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

  return <span ref={ref} className="font-black text-5xl md:text-7xl text-gradient">{count}{suffix}</span>;
}

export default function Home() {
  const [contactRef, inViewContact] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-950 text-white selection:bg-primary/30 selection:text-primary">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-[95vh] flex items-center pt-24 pb-12 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-700" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50 contrast-150 pointer-events-none" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 hover:bg-white/10 transition-colors cursor-default group">
                <div className="h-2 w-2 rounded-full bg-primary animate-ping" />
                <span className="text-sm font-black tracking-widest text-primary uppercase">Trusted by 500+ Enterprises</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black font-display text-white mb-8 tracking-tighter leading-[0.85] filter drop-shadow-2xl">
                Revolutionizing <br />
                <span className="text-gradient">HR & Payroll</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
                Experience the future of workforce management with our AI-powered automation and expert-led compliance solutions.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button 
                  size="lg" 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-gradient-brand text-white h-16 px-10 text-xl font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-[0_20px_40px_rgba(190,90,50,0.3)]"
                >
                  Get Started Now
                  <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="h-16 px-10 text-xl font-bold rounded-2xl border-white/10 bg-white/5 backdrop-blur-md text-white hover:bg-white/10 transition-all"
                >
                  View Services
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4, ease: "backOut" }}
              className="mt-20 relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full scale-75 animate-pulse" />
              <img 
                src="/images/bonded-logo-gold.png" 
                alt="BondedWorks Excellence" 
                className="relative z-10 max-w-[300px] md:max-w-[480px] mx-auto brightness-150 contrast-125 drop-shadow-[0_0_60px_rgba(190,90,50,0.6)] animate-float"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-24 bg-slate-950 border-y border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            <StatsCard icon={<Users className="w-8 h-8" />} value={10} suffix="k+" label="Employees Managed" />
            <StatsCard icon={<Building2 className="w-8 h-8" />} value={500} suffix="+" label="Corporate Clients" />
            <StatsCard icon={<ShieldCheck className="w-8 h-8" />} value={100} suffix="%" label="Compliance Rate" />
            <StatsCard icon={<Award className="w-8 h-8" />} value={15} suffix="+" label="Years Experience" />
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-32 bg-slate-950 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-4xl mx-auto mb-24">
            <h2 className="text-sm font-black tracking-[0.4em] text-primary uppercase mb-6">Our Expertise</h2>
            <h3 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">World-Class Solutions</h3>
            <p className="text-xl md:text-2xl text-slate-400 font-medium leading-relaxed">Precision-engineered services to scale your business effortlessly.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<CreditCard className="w-8 h-8" />} 
              title="Payroll Outsourcing" 
              description="Zero-error processing with automated tax filings and instant salary disbursements."
            />
            <ServiceCard 
              icon={<UserCheck className="w-8 h-8" />} 
              title="HR Management" 
              description="Strategic end-to-end human capital management from onboarding to exit."
            />
            <ServiceCard 
              icon={<ShieldCheck className="w-8 h-8" />} 
              title="Statutory Compliance" 
              description="Stay 100% compliant with PF, ESI, PT, and all labor law regulations globally."
            />
            <ServiceCard 
              icon={<Briefcase className="w-8 h-8" />} 
              title="Staffing Services" 
              description="On-demand access to premium talent across tech, finance, and operations."
            />
            <ServiceCard 
              icon={<Smartphone className="w-8 h-8" />} 
              title="Employee Self-Service" 
              description="Mobile-first portal for leaves, attendance, and instant document access."
            />
            <div className="bg-gradient-brand p-10 rounded-[2.5rem] flex flex-col justify-center items-center text-center text-white group cursor-pointer hover:scale-[1.03] transition-all duration-500 shadow-2xl">
              <h4 className="text-3xl font-black mb-4 tracking-tight">Custom Plan?</h4>
              <p className="text-lg font-medium mb-10 opacity-90">Our consultants are ready to build a bespoke strategy for you.</p>
              <Button variant="outline" className="border-white/30 bg-white/10 backdrop-blur-md text-white font-bold rounded-2xl px-10 h-14 hover:bg-white/20 transition-all text-lg">
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* MARKET LEADERS SECTION */}
      <section className="py-32 bg-slate-900/50 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">Trusted Market Leaders</h2>
            <p className="text-xl text-slate-400 font-medium">Leading enterprises trust BondedWorks for their HR and payroll excellence.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {[
              { src: "https://images.velog.io/images/cromacampus2019/profile/13648330-c3ed-47f1-9031-f80aa83b8b4a/Croma-Campus-Social-Media-Work%20(1).png", alt: "Croma Campus" },
              { src: "https://static.wixstatic.com/media/ca476c_9535369b0e4e490b86fdc760eb993ccf~mv2.jpg", alt: "ABGyan Overseas" },
              { src: "https://yt3.googleusercontent.com/rPf2xMdTh4GbNpWCnKAUFHtJRuGEBC6w7JegQeWGkQo9BxHbLt7vI206YwBdtIAAzeqRR2mHe6g=s900-c-k-c0x00ffffff-no-rj", alt: "TechPratham" },
              { src: "https://xapotechsystems.com/images/xpotechsysytem.png", alt: "XepoTech" },
              { src: "/images/promien.png", alt: "Promien Services" },
              { src: "/images/pradyumna.png", alt: "Pradyumna Info Tech" }
            ].map((logo, idx) => (
              <div key={idx} className="h-40 flex items-center justify-center p-4 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/5 transition-all duration-500 overflow-hidden group hover:bg-white/10 hover:border-white/10">
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="max-h-full w-full object-contain transition-all duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100" 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://placehold.jp/24/1e293b/ffffff/200x80.png?text=${logo.alt.split(' ')[0]}`;
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERS SECTION */}
      <section id="partners" className="py-32 bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="grid grid-cols-2 gap-6">
              {[
                { src: "/images/keka.png", alt: "Keka" },
                { src: "/images/zoho.png", alt: "Zoho" },
                { src: "/images/mynd.png", alt: "MYND" },
                { src: "/images/greythr.png", alt: "greytHR" }
              ].map((partner, idx) => (
                <div key={idx} className="h-48 flex items-center justify-center p-6 bg-white/5 backdrop-blur-sm rounded-[2.5rem] border border-white/5 overflow-hidden hover:bg-white/10 transition-all duration-500 shadow-2xl">
                  <img 
                    src={partner.src} 
                    alt={partner.alt} 
                    className="max-h-full w-full object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-700" 
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://placehold.jp/24/1e293b/ffffff/200x80.png?text=${partner.alt}`;
                    }}
                  />
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-sm font-black tracking-[0.4em] text-primary uppercase mb-6">Our Ecosystem</h2>
              <h3 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">HRMS Partners</h3>
              <p className="text-xl md:text-2xl text-slate-400 mb-12 leading-relaxed font-medium">
                We collaborate with global HR technology leaders to deliver a seamless, high-performance service ecosystem for your enterprise.
              </p>
              <Button 
                variant="outline"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="h-16 px-10 rounded-[1.5rem] border-white/10 bg-white/5 text-white text-lg font-bold hover:bg-white/10 transition-all flex items-center gap-3 group"
              >
                Explore Technology
                <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* GROWTH SECTION */}
      <section className="py-32 bg-slate-900/30 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-8xl font-black text-white mb-20 tracking-tighter">
            We're ready to grow <br />
            <span className="text-gradient">your business...</span>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-24 items-start text-left">
            <div className="space-y-12">
              <FeatureItem title="Unmatched Accuracy" desc="Automated AI-driven systems ensuring 100% error-free payroll processing." />
              <FeatureItem title="Zero Penalty Guarantee" desc="Absolute compliance with global statutory regulations, shielding you from any legal risk." />
              <FeatureItem title="High-Velocity Recruitment" desc="Strategic talent acquisition leveraging advanced matching algorithms for the perfect fit." />
            </div>
            <div className="space-y-12">
              <div className="bg-white/5 backdrop-blur-2xl p-10 rounded-[3rem] border border-white/10 shadow-3xl hover:border-primary/30 transition-all duration-500">
                <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-10 italic text-slate-200 tracking-tight">
                  "Partnering with BondedWorks transformed our HR operations. Administrative overhead dropped by 40% while compliance hit 100%."
                </blockquote>
                <div className="flex items-center gap-6">
                  <div className="h-16 w-16 rounded-2xl bg-primary/20 flex items-center justify-center font-black text-2xl text-primary border border-primary/30 shadow-[0_0_20px_rgba(190,90,50,0.3)]">S</div>
                  <div>
                    <div className="font-black text-white text-xl">Sarah Jenkins</div>
                    <div className="text-primary text-sm font-bold tracking-widest uppercase mt-1">VP of Operations, TechCorp</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-2xl p-10 rounded-[3rem] border border-white/10 shadow-3xl hover:border-secondary/30 transition-all duration-500">
                <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed mb-10 italic text-slate-200 tracking-tight">
                  "The automation provided by BondedWorks has been a game-changer. Accuracy is flawless, and the support is world-class."
                </blockquote>
                <div className="flex items-center gap-6">
                  <div className="h-16 w-16 rounded-2xl bg-secondary/20 flex items-center justify-center font-black text-2xl text-secondary border border-secondary/30 shadow-[0_0_20px_rgba(260,80,65,0.3)]">R</div>
                  <div>
                    <div className="font-black text-white text-xl">Rajesh Kumar</div>
                    <div className="text-secondary text-sm font-bold tracking-widest uppercase mt-1">Director of HR, Global Solutions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-32 bg-slate-950 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-5xl md:text-7xl font-black text-white mb-10 tracking-tight leading-[0.9]">Ready to <br />Scale Faster?</h2>
              <p className="text-xl md:text-2xl text-slate-400 mb-12 font-medium">
                Get a customized enterprise strategy. Our experts will architect a solution tailored specifically for your global workflows.
              </p>
              
              <div className="space-y-8">
                {[
                  { title: "Free Global Consultation", desc: "No-obligation architectural review of your HR ecosystem." },
                  { title: "Bespoke Implementation", desc: "Custom-coded workflows that integrate with your unique stack." },
                  { title: "Hyper-Secure Migration", desc: "Zero-downtime, encrypted data transfer from legacy systems." }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-6 group">
                    <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mt-1 border border-primary/20 group-hover:bg-primary/20 transition-all">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-white tracking-tight">{item.title}</h4>
                      <p className="text-lg text-slate-500 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-1 rounded-[3rem] bg-gradient-brand shadow-3xl transform hover:scale-[1.01] transition-all duration-500">
              <div ref={contactRef} className="bg-slate-900 rounded-[2.9rem] p-8 md:p-12 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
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
    <div className="flex flex-col items-center text-center p-6 bg-white/5 backdrop-blur-md rounded-3xl border border-white/5 hover:border-primary/30 transition-all duration-500 group">
      <div className="mb-6 text-primary bg-primary/10 p-4 rounded-2xl group-hover:scale-110 transition-transform">{icon}</div>
      <CountUp end={value} suffix={suffix} />
      <div className="text-sm font-black text-slate-500 uppercase tracking-widest mt-4">{label}</div>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      variants={fadeIn}
      className="bg-white/5 backdrop-blur-2xl p-10 rounded-[2.5rem] border border-white/5 hover:border-primary/30 hover:shadow-2xl transition-all duration-500 group cursor-default"
    >
      <div className="h-16 w-16 rounded-2xl bg-gradient-brand flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-all duration-500 shadow-xl">
        {icon}
      </div>
      <h3 className="text-2xl font-black text-white mb-4 tracking-tight">{title}</h3>
      <p className="text-slate-400 leading-relaxed font-medium">{description}</p>
    </motion.div>
  );
}

function FeatureItem({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="flex gap-6 group">
      <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:border-primary/30 transition-all duration-500">
        <CheckCircle2 className="w-6 h-6 text-primary" />
      </div>
      <div>
        <h4 className="text-2xl font-black text-white mb-2 tracking-tight">{title}</h4>
        <p className="text-slate-400 leading-relaxed font-medium">{desc}</p>
      </div>
    </div>
  );
}
