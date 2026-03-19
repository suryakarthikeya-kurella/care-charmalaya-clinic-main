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

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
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

      {/* Premium Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0f172a]/95 via-[#1e293b]/85 to-[#1e293b]/70" />

      {/* Gold Spotlight */}
      <div className="absolute top-32 w-[500px] h-[500px] bg-yellow-400/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 pt-32 pb-36 flex flex-col items-center">

        {/* Heading */}
        <div className="max-w-4xl mx-auto">

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight">
            Care Charmalaya
          </h1>

          <p className="mt-5 text-lg md:text-xl italic text-yellow-400 font-medium tracking-wide">
            Where Wellness Meets Radiance
          </p>

          <p className="mt-8 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
            Specialized dermatology care for acne, pigmentation, hair fall and
            advanced laser treatments. Delivering safe, ethical and personalized
            skin solutions trusted by thousands of patients.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <button
              onClick={() => scrollTo("#clinic-appointment-form")}
              className="
                inline-flex items-center gap-2
                px-8 py-4
                rounded-xl
                bg-gradient-to-r from-primary to-indigo-600
                text-white font-semibold
                shadow-2xl
                hover:scale-105
                transition-all duration-300
              "
            >
              <Phone className="w-5 h-5" />
              Book Appointment
            </button>

            <button
              onClick={() => scrollTo("#video-consultation-form")}
              className="
                inline-flex items-center gap-2
                px-8 py-4
                rounded-xl
                border border-white/30
                backdrop-blur-md
                text-white font-semibold
                hover:bg-white/10
                transition-all duration-300
              "
            >
              <Video className="w-5 h-5" />
              Video Consultation
            </button>

          </div>

        </div>

        {/* Premium Stats */}
        <div className="mt-24 w-full max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">

            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="
                  relative
                  bg-white/5
                  backdrop-blur-xl
                  border border-white/10
                  rounded-2xl
                  py-6 px-6
                  text-center
                  shadow-[0_10px_40px_rgba(0,0,0,0.4)]
                  hover:-translate-y-2
                  transition-all duration-300
                "
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <stat.icon className="w-6 h-6 text-yellow-400 mx-auto mb-3" />

                <div className="text-2xl md:text-3xl font-bold text-white">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>

                <div className="text-sm text-white/70 mt-2">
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