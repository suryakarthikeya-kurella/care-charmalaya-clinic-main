import { Instagram, Facebook, MessageCircle, MapPin, Phone, Clock, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="gradient-navy text-navy-foreground">
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Logo + About */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Care Charmalaya" className="w-12 h-12 rounded-full" />
            <div>
              <span className="font-bold text-lg block">Care Charmalaya</span>
              <span className="text-xs text-navy-foreground/60">Skin Care Hospital</span>
            </div>
          </div>

          <p className="text-sm text-navy-foreground/70 leading-relaxed">
            Where Wellness Meets Radiance. Premier skin care hospital delivering safe,
            ethical, and personalized dermatology solutions.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-5">

            {/* Instagram */}
            <a
              href="https://www.instagram.com/carecharmalaya222777/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-navy-foreground/10 flex items-center justify-center hover:bg-navy-foreground/20 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/182A9qzzvM/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-navy-foreground/10 flex items-center justify-center hover:bg-navy-foreground/20 transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/918297022777"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-whatsapp/20 flex items-center justify-center hover:bg-whatsapp/30 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-bold mb-4">Contact Info</h4>

          <div className="space-y-3 text-sm text-navy-foreground/70">

            <p className="flex items-start gap-2">
              <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
              +91 8297022777
            </p>

            <p className="flex items-start gap-2">
              <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
              08819 222777
            </p>

            <p className="flex items-start gap-2">
              <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
              carecharmalaya@gmail.com
            </p>

            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
              Care Charmalaya Skin Care Hospital
            </p>

          </div>
        </div>

        {/* Timings */}
        <div>
          <h4 className="font-bold mb-4">Timings</h4>

          <div className="space-y-3 text-sm text-navy-foreground/70">
            <p className="flex items-start gap-2">
              <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
              Mon – Sat: 10:00 AM – 8:00 PM
            </p>

            <p className="flex items-start gap-2">
              <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
              Sunday: 10:30 am - 1:30 pm
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>

          <div className="space-y-2 text-sm text-navy-foreground/70">
            <a href="#home" className="block hover:text-navy-foreground transition-colors">Home</a>
            <a href="#about" className="block hover:text-navy-foreground transition-colors">About Us</a>
            <a href="#treatments" className="block hover:text-navy-foreground transition-colors">Treatments</a>
            <a href="#products" className="block hover:text-navy-foreground transition-colors">Products</a>
            <a href="#contact" className="block hover:text-navy-foreground transition-colors">Book Appointment</a>
          </div>
        </div>

      </div>
    </div>

    {/* Bottom Footer */}
    <div className="border-t border-navy-foreground/10">
      <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-navy-foreground/50">
        
        <p>© 2026 Care Charmalaya Skin Care Hospital. All Rights Reserved.</p>

        <p>
          Crafted with precision by{" "}
          <a
            href="https://blezex.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-400 bg-clip-text text-transparent hover:opacity-80 transition-all duration-300"
          >
            BlezeX – Fast & Innovation Solutions
          </a>
        </p>

      </div>
    </div>
  </footer>
);

export default Footer;