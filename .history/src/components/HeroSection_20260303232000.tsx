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

    const counter = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [target]);

  return (
    <span>
      {target >= 1000
        ? count.toLocaleString()
        : count}
      {suffix}
    </span>
  );
};

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-visible"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/60 to-navy/30" />
      </div>

      <div className="relative container mx-auto px-4 pt-24 pb-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
            Care Charmalaya
          </h1>

          <p className="mt-3 text-lg md:text-xl italic text-gold font-medium">
            "Where Wellness Meets Radiance"
          </p>

          <p className="mt-6 text-base md:text-lg text-white/80 leading-relaxed max-w-xl">
            Specialized dermatology care for acne, pigmentation, hair fall,
            and advanced laser treatments. Delivering safe, ethical, and
            personalized skin solutions trusted by thousands of patients.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => scrollTo("#clinic-appointment-form")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <Phone className="w-5 h-5" />
              Book Appointment
            </button>

            <button
              onClick={() => scrollTo("#video-consultation-form")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition-all"
            >
              <Video className="w-5 h-5" />
              Video Consultation
            </button>
          </div>
        </div>

        {/* Floating Glass Cards */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-5xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="
                  relative
                  bg-white/8
                  backdrop-blur-md
                  border border-white/20
                  rounded-2xl
                  py-3 px-4
                  text-center
                  shadow-xl
                  hover:-translate-y-1
                  transition-all
                  duration-300
                  overflow-hidden
                "
              >
                {/* Glow Border */}
                <div className="absolute inset-0 rounded-2xl border border-white/20 animate-pulse opacity-40 pointer-events-none" />

                <stat.icon className="w-5 h-5 text-white mx-auto mb-1" />

                <div className="text-lg font-bold text-white">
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