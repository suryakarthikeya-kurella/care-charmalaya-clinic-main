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
  <section id="about" className="section-padding bg-section">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">About Us</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Excellence in Dermatology</h2>
        <p className="mt-4 text-muted-foreground">
          Care Charmalaya is a premier skin care hospital dedicated to delivering world-class dermatological treatments with compassion and integrity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {values.map(v => (
          <div key={v.title} className="glass-card p-6 hover-lift text-center">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
              <v.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
            <p className="text-sm text-muted-foreground">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* Doctor */}
      <div className="glass-card p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center mb-16">
        <img src={doctorImg} alt="Doctor" className="w-48 h-48 md:w-56 md:h-56 rounded-2xl object-cover shadow-lg" loading="lazy" />
        <div>
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">Lead Dermatologist</span>
          <h3 className="mt-2 text-2xl font-bold text-foreground">Dr. Charmalaya</h3>
          <p className="text-muted-foreground mt-1">Dermatologist & Skin Specialist</p>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            With over 9 years of experience in clinical and cosmetic dermatology, Dr. Charmalaya has treated 30,000+ patients 
            with personalized care. Specializing in acne, pigmentation, hair restoration, and advanced laser procedures.
          </p>
          <p className="mt-3 text-sm text-muted-foreground"><strong className="text-foreground">Consultation:</strong> Mon–Sat, 10:00 AM – 7:00 PM</p>
          <button onClick={() => document.querySelector("#clinic-appointment-form")?.scrollIntoView({ behavior: "smooth" })}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg gradient-primary text-primary-foreground text-sm font-semibold shadow-md hover:shadow-lg transition-shadow">
            Book Consultation
          </button>
        </div>
      </div>

      {/* Managing Directors */}
      <div className="text-center mb-8">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">Leadership</span>
        <h3 className="mt-2 text-2xl font-bold text-foreground">Our Managing Directors</h3>
      </div>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {[
          { img: manager1, name: "Mr. Rajesh Kumar", msg: "Our vision is to make premium dermatological care accessible to everyone with empathy and innovation.", vision: "Building a healthcare brand that stands for trust and excellence." },
          { img: manager2, name: "Mr. Suresh Reddy", msg: "We believe in empowering people with confidence through healthy, radiant skin.", vision: "Leading the future of ethical skincare with cutting-edge technology." },
        ].map(m => (
          <div key={m.name} className="glass-card p-6 hover-lift">
            <div className="flex items-center gap-4 mb-4">
              <img src={m.img} alt={m.name} className="w-20 h-20 rounded-xl object-cover shadow-md" loading="lazy" />
              <div>
                <h4 className="font-bold text-foreground">{m.name}</h4>
                <p className="text-sm text-primary font-medium">Managing Director</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground italic">"{m.msg}"</p>
            <p className="mt-3 text-xs text-muted-foreground"><strong className="text-foreground">Vision:</strong> {m.vision}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
