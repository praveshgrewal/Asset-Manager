import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import hsvLogo from "/images/hsv-logo.jpg";

import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { MessageSquare } from "lucide-react";

const navItems = [
  { name: "Home", href: "/" },
  { 
    name: "Services", 
    href: "/#services",
    dropdown: [
      { name: "Payroll Outsourcing", href: "/#services" },
      { name: "HR Management", href: "/#services" },
      { name: "Statutory Compliance", href: "/#services" },
      { name: "Staffing Services", href: "/#services" },
      { name: "Employee Self-Service", href: "/#services" },
    ]
  },
  { 
    name: "Resources", 
    href: "#",
    dropdown: [
      { name: "Case Studies", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Compliance Guide", href: "#" },
    ]
  },
  { name: "About us", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-slate-900/95 backdrop-blur-md shadow-lg border-slate-800 py-3"
          : "bg-slate-900 py-5",
        mobileMenuOpen && "bg-slate-900 h-screen md:h-auto"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative overflow-hidden flex items-center">
              <img src="/images/bonded-logo-gold.png" alt="BondedWorks" className="h-16 w-auto group-hover:scale-105 transition-transform brightness-125 contrast-125" />
            </div>
            <span className={cn("text-3xl font-extrabold font-display tracking-tight text-white")}>
              BondedWorks
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <div 
                key={item.name} 
                className="relative group/item"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.dropdown ? (
                  <div className="relative">
                    <button 
                      className="flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-white transition-colors py-2"
                    >
                      {item.name}
                      <svg className={cn("w-4 h-4 transition-transform", activeDropdown === item.name && "rotate-180")} viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    
                    {activeDropdown === item.name && (
                      <div className="absolute top-full left-0 w-56 bg-slate-800 shadow-2xl rounded-xl border border-slate-700 py-2 mt-0 animate-in fade-in slide-in-from-top-2">
                        {item.dropdown.map((subItem) => (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                          >
                            {subItem.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-0.5 after:bg-white after:transition-all hover:after:w-full"
                  >
                    {item.name}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-slate-800 rounded-full border border-slate-700 transition-all group/expert">
                  <div className="h-8 w-8 rounded-full bg-teal-500/10 flex items-center justify-center group-hover/expert:bg-teal-500/20 transition-colors">
                    <Phone className="w-4 h-4 text-teal-400" />
                  </div>
                  <span className="text-sm font-bold text-slate-200 group-hover/expert:text-white">Talk to Expert</span>
                  <svg className="w-4 h-4 text-slate-500 transition-transform group-data-[state=open]/expert:rotate-180" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-slate-900 border-slate-800 p-2 w-64 shadow-2xl rounded-2xl animate-in fade-in zoom-in-95 duration-200">
                <DropdownMenuItem asChild className="p-0 focus:bg-transparent mb-2">
                  <a 
                    href="tel:9873996785" 
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 transition-all group/call border border-transparent hover:border-slate-700"
                  >
                    <div className="h-10 w-10 rounded-full bg-teal-500/10 flex items-center justify-center group-hover/call:bg-teal-500/20 transition-colors">
                      <Phone className="w-5 h-5 text-teal-400" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold leading-none mb-1">Call Expert</span>
                      <span className="text-sm font-bold text-slate-200 group-hover/call:text-white">9873996785</span>
                    </div>
                  </a>
                </DropdownMenuItem>
                
                <DropdownMenuItem asChild className="p-0 focus:bg-transparent">
                  <a 
                    href="https://wa.me/919873996785" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 transition-all group/wa border border-transparent hover:border-slate-700"
                  >
                    <div className="h-10 w-10 rounded-full bg-green-500/10 flex items-center justify-center group-hover/wa:bg-green-500/20 transition-colors">
                      <MessageSquare className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold leading-none mb-1">WhatsApp</span>
                      <span className="text-sm font-bold text-slate-200 group-hover/wa:text-white">Connect Now</span>
                    </div>
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button 
              onClick={scrollToContact}
              className="bg-gradient-brand text-white shadow-lg text-sm font-bold rounded-full px-6 transition-all hover:scale-105 active:scale-95"
            >
              Request a Demo
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[72px] bg-slate-900 z-40 md:hidden flex flex-col p-6 animate-in slide-in-from-top-5">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <div key={item.name} className="flex flex-col">
                <a
                  href={item.href}
                  className="text-xl font-bold text-white py-4 border-b border-slate-800 flex justify-between items-center"
                  onClick={() => !item.dropdown && setMobileMenuOpen(false)}
                >
                  {item.name}
                  {item.dropdown && <ArrowRight className="w-5 h-5 text-teal-400" />}
                </a>
                {item.dropdown && (
                  <div className="flex flex-col pl-4 gap-2 py-2">
                    {item.dropdown.map((sub) => (
                      <a 
                        key={sub.name} 
                        href={sub.href} 
                        className="text-slate-400 py-2 text-sm"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-auto pt-10 pb-8 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <a href="tel:9873996785" className="flex flex-col items-center justify-center p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <Phone className="w-6 h-6 text-teal-400 mb-2" />
                <span className="text-white font-bold text-sm">Call Now</span>
              </a>
              <a href="https://wa.me/919873996785" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-4 bg-slate-800 rounded-2xl border border-slate-700">
                <MessageSquare className="w-6 h-6 text-green-400 mb-2" />
                <span className="text-white font-bold text-sm">WhatsApp</span>
              </a>
            </div>
            
            <Button 
              className="w-full h-14 text-lg font-bold bg-white text-slate-900 rounded-2xl"
              onClick={scrollToContact}
            >
              Request a Demo
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
