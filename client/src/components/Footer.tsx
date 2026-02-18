import { Facebook, Twitter, Linkedin, Instagram, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="/images/bonded-logo-glow-transparent.png" alt="BondedWorks" className="h-12 w-auto" />
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-xl tracking-tight font-display">BONDED</span>
                <span className="text-white font-bold text-xl tracking-tight font-display">WORKS</span>
              </div>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Delivering expert payroll, HR management, and compliance solutions — we automate your processes so you can focus on scaling.
            </p>
            <div className="flex gap-4">
              <SocialLink icon={<Linkedin className="w-5 h-5" />} href="#" />
              <SocialLink icon={<Twitter className="w-5 h-5" />} href="#" />
              <SocialLink icon={<Facebook className="w-5 h-5" />} href="#" />
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-display">Services</h3>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-teal-400 transition-colors">Payroll Outsourcing</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">HR Management</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Statutory Compliance</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Staffing Services</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Employee Self-Service</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-display">Company</h3>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Client Success</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-display">Contact Us</h3>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-500 mt-1 shrink-0" />
                <span>G-Block<br />Sector 3<br />Uttar Pradesh, 201301</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-500 shrink-0" />
                <a href="tel:9873996785" className="hover:text-white transition-colors">9873996785</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal-500 shrink-0" />
                <a href="mailto:info@bondedworks.com" className="hover:text-white transition-colors">info@bondedworks.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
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
      className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-teal-500 hover:text-white transition-all duration-300"
    >
      {icon}
    </a>
  );
}
