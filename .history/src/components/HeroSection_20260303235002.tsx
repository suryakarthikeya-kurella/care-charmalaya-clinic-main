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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden text-center">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt="Care Charmalaya Skin Clinic"
          className="w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/50" />
      </div>

      <div className="container mx-auto px-4 pt-28 pb-32 flex flex-col items-center">

        {/* Text Content */}
        <div className="max-w-3xl mx-auto">

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
            Care Charmalaya
          </h1>

          <p className="mt-4 text-lg md:text-xl italic text-gold font-medium">
            "Where Wellness Meets Radiance"
          </p>

          <p className="mt-6 text-base sm:text-lg text-white/80 leading-relaxed">
            Specialized dermatology care for acne, pigmentation, hair fall,
            and advanced laser treatments. Delivering safe, ethical, and
            personalized skin solutions trusted by thousands of patients.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollTo("#clinic-appointment-form")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-white font-semibold shadow-xl hover:scale-105 transition-transform duration-300"
            >
              <Phone className="w-5 h-5" />
              Book Appointment
            </button>

            <button
              onClick={() => scrollTo("#video-consultation-form")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition-all"
            >
              <Video className="w-5 h-5" />
              Video Consultation
            </button>
          </div>

        </div>

        {/* Stats Section */}
        <div className="mt-20 w-full max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">

            {stats.map((stat) => (
              <div
                key={stat.label}
                className="
                  bg-white/8
                  backdrop-blur-lg
                  border border-white/15
                  rounded-2xl
                  py-4 px-6
                  text-center
                  shadow-xl
                  animate-floatSlow
                  transition
                "
              >
                <stat.icon className="w-5 h-5 text-white mx-auto mb-2" />

                <div className="text-lg md:text-xl font-bold text-white">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>

                <div className="text-xs md:text-sm text-white/70 mt-1">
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