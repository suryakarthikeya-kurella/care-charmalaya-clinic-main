import { useState, useEffect } from "react";
import { Menu, X, Phone, Video, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navLinks.map(l => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-header" : "bg-white shadow-sm"}`}>
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        <a href="#home" onClick={() => handleNav("#home")} className="flex items-center gap-3">
          <img src={logo} alt="Care Charmalaya" className="h-10 md:h-14 w-10 md:w-14 rounded-full object-cover" />
          <div>
            <span className="font-bold text-sm sm:text-lg text-primary leading-tight block">Care Charmalaya</span>
            <span className="text-[10px] sm:text-xs text-muted-foreground hidden sm:block">Skin Care Hospital</span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeSection === link.href.slice(1)
                  ? "text-primary bg-primary/10"
                  : "text-foreground/70 hover:text-primary hover:bg-primary/5"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a href="#clinic-appointment-form" onClick={() => handleNav("#clinic-appointment-form")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover transition-colors">
            <Phone className="w-4 h-4" /> Book Appointment
          </a>
          <a href="#video-consultation-form" onClick={() => handleNav("#video-consultation-form")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-colors">
            <Video className="w-4 h-4" /> Video Consult
          </a>
          <a href="https://wa.me/9182970222777" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-whatsapp text-whatsapp-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg hover:bg-muted">
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border px-4 pb-4 animate-fade-up">
          {navLinks.map(link => (
            <button key={link.href} onClick={() => handleNav(link.href)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium ${
                activeSection === link.href.slice(1) ? "text-primary bg-primary/10" : "text-foreground/70"
              }`}>
              {link.label}
            </button>
          ))}
          <div className="flex flex-col gap-2 mt-3">
            <a href="#clinic-appointment-form" onClick={() => handleNav("#clinic-appointment-form")}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary text-primary-foreground text-sm font-semibold">
              <Phone className="w-4 h-4" /> Book Appointment
            </a>
            <a href="#video-consultation-form" onClick={() => handleNav("#video-consultation-form")}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-primary text-primary text-sm font-semibold">
              <Video className="w-4 h-4" /> Video Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
