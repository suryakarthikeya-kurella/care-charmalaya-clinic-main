import { Phone, Video, Shield, Clock, Award, Users } from "lucide-react";
import heroBg from "@/assets/hero/hero-bg.png";
import { useEffect, useState } from "react";

const stats = [
  { icon: Users, label: "Patients Treated", value: 30000, suffix: "+" },
  { icon: Award, label: "Years of Excellence", value: 9, suffix: "+" },
  { icon: Shield, label: "Advanced Treatments", value: 30, suffix: "+" },
  { icon: Clock, label: "Emergency Support", value: 24, suffix: "/7" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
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

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-navy text-white">
      
      {/* HERO AREA */}
      <div className="relative min-h-screen flex items-center overflow-hidden">
        
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/60 to-navy/40" />
        </div>

        <div className="container mx-auto px-4 pt-28 pb-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              Care Charmalaya
            </h1>

            <p className="mt-3 text-lg italic text-gold font-medium">
              "Where Wellness Meets Radiance"
            </p>

            <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed">
              Specialized dermatology care for acne, pigmentation, hair fall,
              and advanced laser treatments. Delivering safe, ethical, and
              personalized skin solutions trusted by thousands of patients.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("#clinic-appointment-form")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary font-semibold shadow-lg hover:shadow-xl transition"
              >
                <Phone className="w-5 h-5" />
                Book Appointment
              </button>

              <button
                onClick={() => scrollTo("#video-consultation-form")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/40 font-semibold hover:bg-white/10 transition"
              >
                <Video className="w-5 h-5" />
                Video Consultation
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RESPONSIVE FLOATING CARDS */}
      <div className="relative -mt-12 sm:-mt-16 md:-mt-20 z-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="
                  relative
                  bg-white/10
                  backdrop-blur-md
                  border border-white/20
                  rounded-2xl
                  py-4 px-5
                  text-center
                  shadow-2xl
                  hover:-translate-y-1
                  transition duration-300
                "
              >
                {/* Glow Border */}
                <div className="absolute inset-0 rounded-2xl border border-white/30 opacity-30 animate-pulse pointer-events-none" />

                <stat.icon className="w-5 h-5 text-white mx-auto mb-2" />

                <div className="text-lg font-bold">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>

                <div className="text-xs text-white/70 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default HeroSection;