import { Phone, Video, Shield, Award, Users, Stethoscope } from "lucide-react";
import heroBg from "@/assets/hero/hero-bg.png";
import { useEffect, useState } from "react";

const stats = [
  { icon: Users, label: "Patients Treated", value: 45000, suffix: "+" },
  { icon: Award, label: "Years of Excellence", value: 9, suffix: "+" },
  { icon: Shield, label: "Advanced Treatments", value: 50, suffix: "+" },
  { icon: Stethoscope, label: "Certified Dermatology Care", value: 100, suffix: "%" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1400;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <>
      {target >= 1000 ? count.toLocaleString() : count}
      {suffix}
    </>
  );
};

interface HeroProps {
  setActiveContactTab: (tab: "clinic" | "video") => void;
}

const HeroSection = ({ setActiveContactTab }: HeroProps) => {

  const handleClinicClick = () => {
    setActiveContactTab("clinic");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleVideoClick = () => {
    setActiveContactTab("video");
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0 -z-20">
        <img
          src={heroBg}
          alt="Care Charmalaya Skin Clinic"
          className="w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#020617]/95 via-[#0f172a]/85 to-[#1e293b]/70" />

      {/* Glow */}
      <div className="absolute top-32 w-[500px] h-[500px] bg-yellow-400/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 pt-32 pb-32 flex flex-col items-center">

        {/* Text */}
        <div className="max-w-4xl mx-auto">

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight">
            Care Charmalaya
          </h1>

          <p className="mt-4 text-base md:text-lg italic text-yellow-400 font-medium tracking-wide">
            Where Wellness Meets Radiance
          </p>

          <p className="mt-8 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Specialized dermatology care for acne, pigmentation, hair fall and
            advanced laser treatments. Delivering safe, ethical and personalized
            skin solutions trusted by thousands of patients.
          </p>

          {/* Trust Badges */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-white/70 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-yellow-400" />
              Certified Dermatology Clinic
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-400" />
              9+ Years Experience
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-yellow-400" />
              45,000+ Happy Patients
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <button
              onClick={handleClinicClick}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold shadow-lg hover:shadow-2xl hover:scale-[1.05] transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              Book Appointment
            </button>

            <button
              onClick={handleVideoClick}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold shadow-lg hover:shadow-2xl hover:scale-[1.05] transition-all duration-300"
            >
              <Video className="w-5 h-5" />
              Video Consultation
            </button>

          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 w-full max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="relative bg-white/5 backdrop-blur-xl border border-white/10 hover:border-yellow-400/40 hover:bg-white/10 rounded-2xl py-4 px-5 text-center shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:-translate-y-1 transition-all duration-300"
              >
                <stat.icon className="w-5 h-5 text-yellow-400 mx-auto mb-2" />
                {stat.value && (
                  <div className="text-xl md:text-2xl font-bold text-white leading-tight">
                    <Counter target={stat.value} suffix={stat.suffix} />
                  </div>
                )}
                <div className="text-xs md:text-sm text-white/70 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 animate-bounce text-white/50 text-sm">
          Scroll Down ↓
        </div>

      </div>

      {/* Floating WhatsApp Button */}
      
        href="https://wa.me/918297022777"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl z-50 transition"
      >
        <Phone className="w-6 h-6" />
      </a>

    </section>
  );
};

export default HeroSection;