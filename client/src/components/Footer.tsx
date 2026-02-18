import { Facebook, Twitter, Linkedin, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-950 pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Company Info */}
          <div className="flex flex-col">
            <Link href="/" className="flex items-center gap-3 mb-8 group">
              <img src="/images/bonded-logo-gold.png" alt="BondedWorks" className="h-14 w-auto brightness-150 contrast-125 group-hover:scale-105 transition-all duration-500" />
              <span className="text-3xl font-black font-display tracking-tighter text-white">BondedWorks</span>
            </Link>
            <p className="text-slate-400 mb-8 leading-relaxed font-medium text-lg">
              Revolutionizing HR & Payroll management through intelligent automation and world-class expertise.
            </p>
            <div className="flex gap-4">
              <SocialLink icon={<Linkedin className="w-5 h-5" />} href="#" />
              <SocialLink icon={<Twitter className="w-5 h-5" />} href="#" />
              <SocialLink icon={<Facebook className="w-5 h-5" />} href="#" />
              <SocialLink icon={<Instagram className="w-5 h-5" />} href="#" />
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-black mb-8 font-display text-white tracking-tight uppercase text-sm tracking-[0.2em]">Services</h3>
            <ul className="space-y-5 text-slate-400 font-medium">
              <li><a href="#services" className="hover:text-primary transition-all duration-300 flex items-center gap-2 group"><span className="h-1 w-0 group-hover:w-2 bg-primary transition-all" /> Payroll Outsourcing</a></li>
              <li><a href="#services" className="hover:text-primary transition-all duration-300 flex items-center gap-2 group"><span className="h-1 w-0 group-hover:w-2 bg-primary transition-all" /> HR Management</a></li>
              <li><a href="#services" className="hover:text-primary transition-all duration-300 flex items-center gap-2 group"><span className="h-1 w-0 group-hover:w-2 bg-primary transition-all" /> Statutory Compliance</a></li>
              <li><a href="#services" className="hover:text-primary transition-all duration-300 flex items-center gap-2 group"><span className="h-1 w-0 group-hover:w-2 bg-primary transition-all" /> Staffing Services</a></li>
              <li><a href="#services" className="hover:text-primary transition-all duration-300 flex items-center gap-2 group"><span className="h-1 w-0 group-hover:w-2 bg-primary transition-all" /> Employee Self-Service</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xl font-black mb-8 font-display text-white tracking-tight uppercase text-sm tracking-[0.2em]">Company</h3>
            <ul className="space-y-5 text-slate-400 font-medium">
              <li><a href="#" className="hover:text-primary transition-all duration-300 flex items-center gap-2 group"><span className="h-1 w-0 group-hover:w-2 bg-primary transition-all" /> About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-all duration-300 flex items-center gap-2 group"><span className="h-1 w-0 group-hover:w-2 bg-primary transition-all" /> Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-all duration-300 flex items-center gap-2 group"><span className="h-1 w-0 group-hover:w-2 bg-primary transition-all" /> Success Stories</a></li>
              <li><a href="#" className="hover:text-primary transition-all duration-300 flex items-center gap-2 group"><span className="h-1 w-0 group-hover:w-2 bg-primary transition-all" /> Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-black mb-8 font-display text-white tracking-tight uppercase text-sm tracking-[0.2em]">Contact</h3>
            <ul className="space-y-6 text-slate-400 font-medium">
              <li className="flex items-start gap-4 group">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="leading-snug">Sector 2, Noida,<br />Uttar Pradesh 201301</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <a href="tel:9873996785" className="hover:text-white transition-colors">9873996785</a>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <a href="mailto:info@bondedworks.com" className="hover:text-white transition-colors">info@bondedworks.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 font-bold uppercase tracking-widest text-xs">
          <p>© {new Date().getFullYear()} BondedWorks. Built for Scale.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a 
      href={href} 
      className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-400 hover:bg-primary/20 hover:text-primary border border-white/5 hover:border-primary/30 transition-all duration-500 shadow-xl"
    >
      {icon}
    </a>
  );
}
