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
  <section id="about" className="relative section-padding bg-section overflow-hidden">

    {/* Soft Background Highlight */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-3xl rounded-full opacity-40 pointer-events-none" />

    <div className="relative container mx-auto">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">About Us</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Excellence in Dermatology</h2>
        <p className="mt-4 text-muted-foreground">
          Care Charmalaya is a premier skin care hospital dedicated to delivering world-class dermatological treatments with compassion and integrity.
        </p>
      </div>

      {/* Values */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {values.map(v => (
          <div
            key={v.title}
            className="
              bg-white/60 dark:bg-white/10
              backdrop-blur-md
              border border-white/30
              rounded-2xl
              p-6
              hover:-translate-y-1
              transition-all
              duration-300
              shadow-lg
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

      {/* Doctor Section */}
      <div className="
        bg-white/60 dark:bg-white/10
        backdrop-blur-lg
        border border-white/30
        rounded-3xl
        p-8 md:p-12
        flex flex-col md:flex-row gap-8 items-center
        mb-20
        shadow-xl
      ">
        <img
          src={doctorImg}
          alt="Doctor"
          className="w-48 h-48 md:w-56 md:h-56 rounded-3xl object-cover shadow-lg"
          loading="lazy"
        />
        <div>
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">Lead Dermatologist</span>
          <h3 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">Dr. Charmalaya</h3>
          <p className="text-muted-foreground mt-1">Dermatologist & Skin Specialist</p>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            With over 9 years of experience in clinical and cosmetic dermatology, Dr. Charmalaya has treated 30,000+ patients 
            with personalized care. Specializing in acne, pigmentation, hair restoration, and advanced laser procedures.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            <strong className="text-foreground">Consultation:</strong> Mon–Sat, 10:00 AM – 7:00 PM
          </p>
        </div>
      </div>

      {/* Leadership Section */}
      <div className="text-center mb-10">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">Leadership</span>
        <h3 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">Our Managing Directors</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {[
          {
            img: manager1,
            name: "Mr. Rajesh Kumar",
            msg: "Our vision is to make premium dermatological care accessible to everyone with empathy and innovation.",
            vision: "Building a healthcare brand that stands for trust and excellence.",
          },
          {
            img: manager2,
            name: "Mr. Suresh Reddy",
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
            {/* Soft Highlight Inside Card */}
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

            <p className="text-base text-muted-foreground italic leading-relaxed relative">
              "{m.msg}"
            </p>

            <p className="mt-4 text-sm text-muted-foreground leading-relaxed relative">
              <strong className="text-foreground">Vision:</strong> {m.vision}
            </p>
          </div>
        ))}
      </div>

    </div>
  </section>
);

export default AboutSection;