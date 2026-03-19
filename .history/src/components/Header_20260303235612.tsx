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
    <header
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${
          scrolled
            ? "bg-white/70 backdrop-blur-xl shadow-lg border-b border-white/20"
            : "bg-transparent"
        }
      `}
    >
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">

        {/* Logo */}
        <button
          onClick={() => handleNav("#home")}
          className="flex items-center gap-3 group"
        >
          <img
            src={logo}
            alt="Care Charmalaya"
            className="h-10 md:h-12 w-10 md:w-12 rounded-full object-cover shadow-md group-hover:scale-105 transition"
          />
          <div className="text-left">
            <span className="font-bold text-base md:text-lg text-primary block leading-tight">
              Care Charmalaya
            </span>
            <span className="text-xs text-muted-foreground hidden sm:block">
              Skin Care Hospital
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map(link => {
            const isActive = activeSection === link.href.slice(1);

            return (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`
                  relative text-sm font-medium transition
                  ${
                    isActive
                      ? "text-primary"
                      : "text-foreground/70 hover:text-primary"
                  }
                `}
              >
                {link.label}

                {/* Underline animation */}
                <span
                  className={`
                    absolute left-0 -bottom-1 h-[2px] bg-primary transition-all duration-300
                    ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                  `}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Side CTA */}
        <div className="hidden md:flex items-center gap-3">

          <button
            onClick={() => handleNav("#clinic-appointment-form")}
            className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold shadow-md hover:shadow-xl hover:scale-105 transition"
          >
            Book Appointment
          </button>

          <a
            href="https://wa.me/919440959692"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-green-500 text-white shadow-md hover:scale-105 transition"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-muted transition"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white/90 backdrop-blur-xl border-t border-border px-4 py-6 shadow-xl">
          <div className="flex flex-col gap-4">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-left text-sm font-medium text-foreground/80 hover:text-primary transition"
              >
                {link.label}
              </button>
            ))}

            <button
              onClick={() => handleNav("#clinic-appointment-form")}
              className="mt-4 px-4 py-3 rounded-lg bg-primary text-white text-sm font-semibold"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;