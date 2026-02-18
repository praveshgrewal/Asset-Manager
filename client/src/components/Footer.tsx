import { Facebook, Twitter, Linkedin, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-950 pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <img src="/images/bonded-logo-gold.png" alt="BondedWorks" className="h-12 w-auto brightness-125 contrast-125 group-hover:scale-105 transition-transform" />
              <span className="text-2xl font-extrabold font-display text-white">BondedWorks</span>
            </Link>
            <p className="text-slate-400 mb-6 leading-relaxed font-medium">
              Professional HR and payroll services tailored for modern enterprises. Precision, compliance, and excellence in every process.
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
            <h3 className="text-lg font-bold mb-6 font-display text-white">Services</h3>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#services" className="hover:text-primary transition-colors">Payroll Outsourcing</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">HR Management</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Statutory Compliance</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Staffing Services</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Employee Self-Service</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-display text-white">Company</h3>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-display text-white">Contact Us</h3>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
                <span>Sector 2, Noida,<br />Uttar Pradesh 201301</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:9873996785" className="hover:text-white transition-colors">9873996785</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:info@bondedworks.com" className="hover:text-white transition-colors">info@bondedworks.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} BondedWorks. All rights reserved.</p>
          <p>Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a 
      href={href} 
      className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-primary/20 hover:text-primary transition-all duration-300 border border-white/5"
    >
      {icon}
    </a>
  );
}
