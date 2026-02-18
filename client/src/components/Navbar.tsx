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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-md border-slate-200 py-3"
          : "bg-transparent py-5 border-transparent",
        mobileMenuOpen && "bg-white h-screen md:h-auto"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative overflow-hidden flex items-center">
              <img src="/images/bonded-logo-gold.png" alt="BondedWorks" className="h-16 w-auto group-hover:scale-105 transition-transform brightness-125 contrast-125" />
            </div>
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
                      className={cn(
                        "flex items-center gap-1 text-sm font-medium transition-colors py-2",
                        isScrolled ? "text-slate-600 hover:text-slate-900" : "text-white/80 hover:text-white"
                      )}
                    >
                      {item.name}
                      <svg className={cn("w-4 h-4 transition-transform", activeDropdown === item.name && "rotate-180")} viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    
                    {activeDropdown === item.name && (
                      <div className="absolute top-full left-0 w-56 bg-white shadow-xl rounded-xl border border-slate-100 py-2 mt-0 animate-in fade-in slide-in-from-top-2">
                        {item.dropdown.map((subItem) => (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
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
                    className={cn(
                      "text-sm font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-0.5 after:transition-all hover:after:w-full",
                      isScrolled 
                        ? "text-slate-600 hover:text-slate-900 after:bg-slate-900" 
                        : "text-white/80 hover:text-white after:bg-white"
                    )}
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
                <button className="flex items-center justify-center h-10 w-16 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/20 shadow-sm transition-all group/expert">
                  <Phone className={cn("w-5 h-5 transition-transform group-hover:scale-110", isScrolled ? "text-slate-700" : "text-white")} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-white border-slate-100 p-2 min-w-[120px] shadow-xl rounded-2xl animate-in fade-in zoom-in-95 duration-200">
                <div className="flex flex-row gap-2">
                  <DropdownMenuItem asChild className="p-0 focus:bg-transparent">
                    <a 
                      href="tel:9873996785" 
                      className="flex items-center justify-center h-12 w-12 rounded-xl bg-slate-50 hover:bg-teal-50 transition-all group/call border border-slate-100 hover:border-teal-200"
                      title="Call Expert"
                    >
                      <Phone className="w-5 h-5 text-teal-600" />
                    </a>
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem asChild className="p-0 focus:bg-transparent">
                    <a 
                      href="https://wa.me/919873996785" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center h-12 w-12 rounded-xl bg-slate-50 hover:bg-green-50 transition-all group/wa border border-slate-100 hover:border-green-200"
                      title="WhatsApp"
                    >
                      <MessageSquare className="w-5 h-5 text-green-600" />
                    </a>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button 
              onClick={scrollToContact}
              className="bg-gradient-brand text-white shadow-lg text-sm font-bold rounded-full px-6 transition-all hover:scale-105 active:scale-95"
            >
              Request a Demo
            </Button>
          </div>

          <button
            className={cn("md:hidden p-2 transition-colors", isScrolled ? "text-slate-900" : "text-white")}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[72px] bg-white z-40 md:hidden flex flex-col p-6 animate-in slide-in-from-top-5">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <div key={item.name} className="flex flex-col">
                <a
                  href={item.href}
                  className="text-xl font-bold text-slate-900 py-4 border-b border-slate-100 flex justify-between items-center"
                  onClick={() => !item.dropdown && setMobileMenuOpen(false)}
                >
                  {item.name}
                  {item.dropdown && <ArrowRight className="w-5 h-5 text-teal-600" />}
                </a>
                {item.dropdown && (
                  <div className="flex flex-col pl-4 gap-2 py-2">
                    {item.dropdown.map((sub) => (
                      <a 
                        key={sub.name} 
                        href={sub.href} 
                        className="text-slate-500 py-2 text-sm"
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
              <a href="tel:9873996785" className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Phone className="w-6 h-6 text-teal-600 mb-2" />
                <span className="text-slate-900 font-bold text-sm">Call Now</span>
              </a>
              <a href="https://wa.me/919873996785" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <MessageSquare className="w-6 h-6 text-green-600 mb-2" />
                <span className="text-slate-900 font-bold text-sm">WhatsApp</span>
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
