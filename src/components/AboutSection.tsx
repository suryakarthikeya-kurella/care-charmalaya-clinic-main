import { Heart, Shield, Stethoscope, Sparkles, Phone } from "lucide-react";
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
            className="bg-white/50 dark:bg-white/10 backdrop-blur-lg border border-white/30 rounded-2xl p-6 shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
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
      <div className="max-w-5xl mx-auto mb-24">
        <div className="bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-3xl p-6 md:p-8 shadow-xl flex flex-col md:flex-row items-center gap-6 hover:shadow-2xl transition">

          <div className="relative">
            <img
              src={doctorImg}
              alt="Dr. Bhargavi"
              className="w-36 h-36 md:w-40 md:h-40 rounded-2xl object-cover shadow-md"
              loading="lazy"
            />

            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-3 py-1 rounded-full shadow">
              Dermatologist
            </div>
          </div>

          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-foreground">
              Dr. M.Bhargavi
            </h3>

            <p className="text-primary font-medium text-sm mt-1">
              MBBS, MD , DVL, DNB
            </p>

            <p className="text-sm text-muted-foreground mt-3 leading-relaxed max-w-lg">
              With over <strong>9 years of clinical experience</strong>, Dr. M.Bhargavi
              has successfully treated more than <strong>45,000 patients</strong>.
              Specializing in acne treatment, pigmentation care, hair restoration,
              and advanced dermatological laser procedures.
            </p>

            <p className="text-xs text-muted-foreground mt-3">
              Consultation Hours: <strong>Mon – Sat | Morning: 10:00 AM – 1:30 PM | Evening: 6:00 PM – 8:00 PM</strong>
            </p>

            <button
              onClick={() =>
                document
                  .querySelector("#clinic-appointment-form")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-4 px-5 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:opacity-90 transition"
            >
              Book Consultation
            </button>
          </div>

        </div>
      </div>

      {/* Leadership */}
      <div className="text-center mb-12">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">
          Leadership
        </span>
        <h3 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">
          Our Managing Directors
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {[
          {
            img: manager1,
            name: "Mr. Bobba Srinivas",
            phone: "+91 9490969777",
            msg: "Our vision is to make premium dermatological care accessible to everyone with empathy and innovation.",
            vision: "Building a healthcare brand that stands for trust and excellence.",
          },
          {
            img: manager2,
            name: "Ms. Bobba Sandhya",
            phone: "+91 9440959692",
            msg: "We believe in empowering people with confidence through healthy, radiant skin.",
            vision: "Leading the future of ethical skincare with cutting-edge technology.",
          },
        ].map((m) => (
          <div
            key={m.name}
            className="bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-xl transition"
          >
            <div className="flex items-center gap-4 mb-4">
              <img
                src={m.img}
                alt={m.name}
                className="w-20 h-20 rounded-xl object-cover shadow"
                loading="lazy"
              />

              <div>
                <h4 className="text-lg font-bold text-foreground">
                  {m.name}
                </h4>

                <p className="text-primary text-sm font-semibold">
                  Managing Director
                </p>

                <p className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                  <Phone className="w-3 h-3" />
                  <a
                    href={`tel:${m.phone}`}
                    className="hover:text-primary"
                  >
                    {m.phone}
                  </a>
                </p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground italic leading-relaxed">
              "{m.msg}"
            </p>

            <p className="mt-3 text-xs text-muted-foreground">
              <strong className="text-foreground">Vision:</strong> {m.vision}
            </p>
          </div>
        ))}
      </div>

      {/* Hospital Legacy Timeline */}
      <div className="max-w-5xl mx-auto mt-24">

        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            Our Legacy
          </span>

          <h3 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">
            A Journey of Care & Excellence
          </h3>
        </div>

        <div className="grid md:grid-cols-4 gap-6 text-center">
          {[
            { year: "2016", title: "Hospital Founded" },
            { year: "2019", title: "Advanced Laser Technology" },
            { year: "2021", title: "25,000+ Patients Treated" },
            { year: "2025", title: "Leading Dermatology Center" },
          ].map((item) => (
            <div
              key={item.year}
              className="bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-2xl p-6 shadow-md"
            >
              <h4 className="text-3xl font-bold text-primary">
                {item.year}
              </h4>

              <p className="text-sm text-muted-foreground mt-2">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* Patient Stats */}
      <div className="max-w-5xl mx-auto mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { number: "45,000+", label: "Happy Patients" },
            { number: "9+", label: "Years Experience" },
            { number: "50+", label: "Advanced Treatments" },
            { number: "100%", label: "Patient Satisfaction" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-primary/5 border border-primary/10 rounded-2xl p-6 shadow-sm"
            >
              <h4 className="text-3xl md:text-4xl font-bold text-primary">
                {stat.number}
              </h4>

              <p className="text-sm text-muted-foreground mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications */}
      <div className="max-w-5xl mx-auto mt-24">

        <div className="text-center mb-10">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            Certifications
          </span>

          <h3 className="mt-2 text-2xl md:text-3xl font-bold text-foreground">
            Trusted Medical Standards
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

          {[
            "Indian Association of Dermatologists",
            "Laser Treatment Certified",
            "Medical Safety Standards",
            "Advanced Dermatology Training",
          ].map((cert) => (
            <div
              key={cert}
              className="bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-2xl p-5 shadow-sm"
            >
              <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                {cert}
              </p>
            </div>
          ))}

        </div>
      </div>

    </div>
  </section>
);

export default AboutSection;