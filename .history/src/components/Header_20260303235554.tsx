import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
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
        fixed top-6 left-1/2 -translate-x-1/2 z-50
        transition-all duration-500
        w-[95%] max-w-7xl
        ${
          scrolled
            ? "bg-white/85 backdrop-blur-xl shadow-2xl border border-white/30"
            : "bg-white/15 backdrop-blur-lg border border-white/20"
        }
        rounded-2xl
      `}
    >
      <div className="flex items-center justify-between px-6 md:px-10 py-4">

        {/* Logo + Brand */}
        <button
          onClick={() => handleNav("#home")}
          className="flex items-center gap-4"
        >
          <img
            src={logo}
            alt="Care Charmalaya"
            className="h-12 w-12 md:h-14 md:w-14 rounded-full object-cover shadow-md transition-transform duration-300 hover:scale-105"
          />

          <div className="text-left">
            <span className="block font-bold text-lg md:text-xl lg:text-2xl text-primary leading-tight">
              Care Charmalaya
            </span>
            <span className="hidden sm:block text-xs text-muted-foreground tracking-wide">
              Skin Care Hospital
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition duration-300"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={() => handleNav("#clinic-appointment-form")}
            className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Book Appointment
          </button>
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
        <div className="lg:hidden px-6 pb-6 pt-2">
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
              className="mt-3 px-5 py-3 rounded-xl bg-primary text-white text-sm font-semibold"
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