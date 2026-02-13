import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import hsvLogo from "/images/hsv-logo.jpg";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/#about" },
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
  { name: "Clients", href: "/#clients" },
  { name: "Testimonials", href: "/#testimonials" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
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
          ? "bg-white/90 backdrop-blur-md shadow-sm border-gray-100 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative overflow-hidden">
              <img src="/images/hsv-logo.png" alt="Bonded Works" className="h-12 w-auto group-hover:scale-105 transition-transform" />
            </div>
            <span className={cn("text-2xl font-extrabold font-display tracking-tight text-gray-900", isScrolled ? "text-gray-900" : "text-gray-900")}>
              Bonded Works
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group/item">
                {item.dropdown ? (
                  <button 
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                    className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary transition-colors py-2"
                  >
                    {item.name}
                    <svg className={cn("w-4 h-4 transition-transform", servicesDropdownOpen && "rotate-180")} viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-56 bg-white shadow-xl rounded-xl border border-gray-100 py-2 mt-0 animate-in fade-in slide-in-from-top-2">
                        {item.dropdown.map((subItem) => (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                          >
                            {subItem.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="text-sm font-medium text-gray-600 hover:text-primary transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
                  >
                    {item.name}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:9873996785" className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">
              <Phone className="w-4 h-4 text-primary" />
              <span className="font-bold">9873996785</span>
            </a>
            <Button 
              onClick={scrollToContact}
              className="bg-gradient-brand hover:opacity-90 shadow-lg shadow-primary/20 text-white rounded-full px-6 transition-all hover:translate-y-[-1px]"
            >
              Request a Demo
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b shadow-lg p-4 md:hidden flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-lg font-medium text-gray-800 py-2 border-b border-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <Button 
            className="w-full bg-gradient-brand mt-4"
            onClick={scrollToContact}
          >
            Request a Demo
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}
    </nav>
  );
}
