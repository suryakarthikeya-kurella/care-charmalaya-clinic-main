import { Heart, Shield, Stethoscope, Sparkles } from "lucide-react";
import doctorImg from "@/assets/doctor/doctor.png";
import manager1 from "@/assets/managers/manager1.png";
import manager2 from "@/assets/managers/manager2.png";

const values = [
  { icon: Heart, title: "Patient-First Care", desc: "Every treatment plan is personalized to your unique skin needs." },
  { icon: Shield, title: "Hygiene Standards", desc: "International-grade sterilization and safety protocols." },
  { icon: Stethoscope, title: "Ethical Practice", desc: "Honest consultations with transparent treatment options." },
  { icon: Sparkles, title: "Advanced Technology", desc: "Latest dermatological equipment and proven techniques." },
];

const AboutSection = () => (
  <section id="about" className="relative py-20 bg-section overflow-hidden">

    {/* Background Highlight */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-3xl rounded-full opacity-40 pointer-events-none" />

    <div className="relative container mx-auto px-4">

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">
          About Us
        </span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
          Excellence in Dermatology
        </h2>
        <p className="mt-4 text-muted-foreground">
          Care Charmalaya is a premier skin care hospital dedicated to delivering
          world-class dermatological treatments with compassion and integrity.
        </p>
      </div>

      {/* Core Values */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {values.map((v) => (
          <div
            key={v.title}
            className="
              bg-white/50 dark:bg-white/10
              backdrop-blur-lg
              border border-white/30
              rounded-2xl
              p-6
              shadow-lg
              hover:-translate-y-1
              transition-all
              duration-300
              text-center
            "
          >
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
              <v.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
            <p className="text-sm text-muted-foreground">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* Doctor Section (Floating) */}
      <div className="relative mb-24">
        <div
          className="
            relative
            max-w-6xl
            mx-auto
            bg-white/50 dark:bg-white/10
            backdrop-blur-xl
            border border-white/30
            rounded-3xl
            p-6 sm:p-8 md:p-12
            flex flex-col lg:flex-row
            items-center
            gap-8 md:gap-12
            shadow-2xl
            animate-float
          "
        >
          {/* Soft Glow */}
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-primary/20 blur-3xl rounded-full opacity-40 pointer-events-none" />

          {/* Doctor Image */}
          <div className="flex-shrink-0">
            <img
              src={doctorImg}
              alt="Dr. Charmalaya"
              className="
                w-40 h-40
                sm:w-48 sm:h-48
                md:w-56 md:h-56
                lg:w-64 lg:h-64
                rounded-3xl
                object-cover
                shadow-xl
              "
              loading="lazy"
            />
          </div>

          {/* Doctor Content */}
          <div className="text-center lg:text-left">
            <span className="text-primary font-semibold text-sm tracking-widest uppercase">
              Lead Dermatologist
            </span>

            <h3 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
              Dr. Charmalaya
            </h3>

            <p className="text-muted-foreground mt-1">
              Dermatologist & Skin Specialist
            </p>

            <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
              With over 9 years of experience in clinical and cosmetic dermatology,
              Dr. Charmalaya has treated 30,000+ patients with personalized care.
              Specializing in acne, pigmentation, hair restoration, and advanced
              laser procedures.
            </p>

            <p className="mt-4 text-sm text-muted-foreground">
              <strong className="text-foreground">Consultation:</strong>{" "}
              Mon–Sat, 10:00 AM – 7:00 PM
            </p>

            <button
              onClick={() =>
                document
                  .querySelector("#clinic-appointment-form")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                px-6
                py-3
                rounded-xl
                gradient-primary
                text-primary-foreground
                text-sm
                font-semibold
                shadow-lg
                hover:shadow-xl
                transition-all
              "
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Leadership Section */}
      <div className="text-center mb-12">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">
          Leadership
        </span>
        <h3 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">
          Our Managing Directors
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {[
          {
            img: manager1,
            name: "Mr. Bobba Srinivas",
            msg: "Our vision is to make premium dermatological care accessible to everyone with empathy and innovation.",
            vision: "Building a healthcare brand that stands for trust and excellence.",
          },
          {
            img: manager2,
            name: "Ms. Bobba Sandhya",
            msg: "We believe in empowering people with confidence through healthy, radiant skin.",
            vision: "Leading the future of ethical skincare with cutting-edge technology.",
          },
        ].map((m) => (
          <div
            key={m.name}
            className="
              relative
              bg-white/50 dark:bg-white/10
              backdrop-blur-lg
              border border-white/30
              rounded-3xl
              p-8 md:p-10
              shadow-xl
              hover:-translate-y-2
              transition-all
              duration-300
              overflow-hidden
            "
          >
            {/* Card Glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 blur-3xl rounded-full opacity-40 pointer-events-none" />

            <div className="flex items-center gap-6 mb-6 relative">
              <img
                src={m.img}
                alt={m.name}
                className="w-24 h-24 md:w-28 md:h-28 rounded-2xl object-cover shadow-lg"
                loading="lazy"
              />
              <div>
                <h4 className="text-xl md:text-2xl font-bold text-foreground">
                  {m.name}
                </h4>
                <p className="text-primary font-semibold mt-1">
                  Managing Director
                </p>
              </div>
            </div>

            <p className="text-base text-muted-foreground italic leading-relaxed">
              "{m.msg}"
            </p>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Vision:</strong> {m.vision}
            </p>
          </div>
        ))}
      </div>

    </div>
  </section>
);

export default AboutSection;