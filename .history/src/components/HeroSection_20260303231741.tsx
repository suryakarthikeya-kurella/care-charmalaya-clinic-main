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
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
        />
        {/* Slightly lighter overlay for better blur visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/60 to-navy/30" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight animate-fade-up">
            Care Charmalaya
          </h1>

          <p className="mt-3 text-lg md:text-xl italic text-gold font-medium animate-fade-up animate-fade-up-delay-1">
            "Where Wellness Meets Radiance"
          </p>

          <p className="mt-6 text-base md:text-lg text-white/80 leading-relaxed max-w-xl animate-fade-up animate-fade-up-delay-2">
            Specialized dermatology care for acne, pigmentation, hair fall, and
            advanced laser treatments. Delivering safe, ethical, and
            personalized skin solutions trusted by thousands of patients.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up animate-fade-up-delay-3">
            <button
              onClick={() => scrollTo("#clinic-appointment-form")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all"
            >
              <Phone className="w-5 h-5" />
              Book Appointment
            </button>

            <button
              onClick={() => scrollTo("#video-consultation-form")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-all"
            >
              <Video className="w-5 h-5" />
              Video Consultation
            </button>
          </div>
        </div>

        {/* Glass Stat Cards */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto animate-fade-up animate-fade-up-delay-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="
                bg-white/10
                backdrop-blur-md
                border border-white/20
                rounded-2xl
                py-4 px-4 md:py-5 md:px-5
                text-center
                shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >
              <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white mx-auto mb-2" />

              <div className="text-lg md:text-xl font-bold text-white">
                {stat.value}
              </div>

              <div className="text-xs md:text-sm text-white/70 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;