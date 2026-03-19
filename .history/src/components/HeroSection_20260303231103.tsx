import { Phone, Video, Shield, Clock, Award, Users } from "lucide-react";
import heroBg from "@/assets/hero/hero-bg.png";

const stats = [
  { icon: Users, label: "Patients Treated", value: "30,000+" },
  { icon: Award, label: "Years of Excellence", value: "9+" },
  { icon: Shield, label: "Advanced Treatments", value: "30+" },
  { icon: Clock, label: "Emergency Support", value: "24/7" },
];

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/40" />
      </div>
      <div className="relative container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-navy-foreground leading-tight animate-fade-up">
            Care Charmalaya
          </h1>
          <p className="mt-3 text-lg md:text-xl italic text-gold font-medium animate-fade-up animate-fade-up-delay-1">
            "Where Wellness Meets Radiance"
          </p>
          <p className="mt-6 text-base md:text-lg text-navy-foreground/80 leading-relaxed max-w-xl animate-fade-up animate-fade-up-delay-2">
            Specialized dermatology care for acne, pigmentation, hair fall, and advanced laser treatments. 
            Delivering safe, ethical, and personalized skin solutions trusted by thousands of patients.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up animate-fade-up-delay-3">
            <button onClick={() => scrollTo("#clinic-appointment-form")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-base shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all">
              <Phone className="w-5 h-5" /> Book Appointment
            </button>
            <button onClick={() => scrollTo("#video-consultation-form")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-navy-foreground/30 text-navy-foreground font-semibold text-base hover:bg-navy-foreground/10 transition-colors">
              <Video className="w-5 h-5" /> Video Consultation
            </button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-up animate-fade-up-delay-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card p-4 md:p-5 text-center hover-lift">
              <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-xl md:text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
