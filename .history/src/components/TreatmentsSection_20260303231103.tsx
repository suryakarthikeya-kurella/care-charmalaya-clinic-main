import { Sparkles, Scissors, Zap } from "lucide-react";

const treatments = [
  {
    icon: Sparkles,
    title: "Skin Treatments",
    items: ["Acne Treatment", "Pigmentation", "Eczema", "Psoriasis", "Anti-Aging", "Chemical Peels", "Medi-Facials"],
    color: "from-primary to-primary-hover",
  },
  {
    icon: Scissors,
    title: "Hair Treatments",
    items: ["Hair Fall Treatment", "PRP Therapy", "Hair Growth", "Dandruff", "Alopecia", "Mesotherapy"],
    color: "from-primary-hover to-primary",
  },
  {
    icon: Zap,
    title: "Laser Treatments",
    items: ["Laser Hair Removal", "Skin Resurfacing", "Scar Removal", "Pigmentation Removal", "Tattoo Removal"],
    color: "from-primary to-primary-hover",
  },
];

const TreatmentsSection = () => (
  <section id="treatments" className="section-padding">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">Our Treatments</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Advanced Dermatology Solutions</h2>
        <p className="mt-4 text-muted-foreground">Comprehensive skin, hair, and laser treatments using the latest technology.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {treatments.map(t => (
          <div key={t.title} className="glass-card overflow-hidden hover-lift group">
            <div className={`h-2 bg-gradient-to-r ${t.color}`} />
            <div className="p-6">
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <t.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">{t.title}</h3>
              <ul className="space-y-2">
                {t.items.map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TreatmentsSection;
