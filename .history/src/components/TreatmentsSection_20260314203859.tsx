import { Sparkles, Scissors, Zap, Check } from "lucide-react";

const treatments = [
  {
    icon: Sparkles,
    title: "Skin Treatments",
    items: [
      "Acne Treatment",
      "Pigmentation",
      "Eczema",
      "Psoriasis",
      "Anti-Aging",
      "Chemical Peels",
      "Medi-Facials",
    ],
    color: "from-primary to-primary-hover",
  },
  {
    icon: Scissors,
    title: "Hair Treatments",
    items: [
      "Hair Fall Treatment",
      "PRP Therapy",
      "Hair Growth",
      "Dandruff",
      "Alopecia",
      "Mesotherapy",
    ],
    color: "from-primary-hover to-primary",
  },
  {
    icon: Zap,
    title: "Laser Treatments",
    items: [
      "Laser Hair Removal",
      "Skin Resurfacing",
      "Scar Removal",
      "Pigmentation Removal",
      "Tattoo Removal",
    ],
    color: "from-primary to-primary-hover",
  },
];

const TreatmentsSection = () => (
  <section id="treatments" className="relative section-padding bg-section">

    <div className="container mx-auto">

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">
          Our Treatments
        </span>

        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
          Advanced Dermatology Solutions
        </h2>

        <p className="mt-4 text-muted-foreground">
          Comprehensive skin, hair, and laser treatments using the latest
          dermatology technology and clinical expertise.
        </p>
      </div>

      {/* Treatment Cards */}
      <div className="grid md:grid-cols-3 gap-8">

        {treatments.map((t) => (
          <div
            key={t.title}
            className="group relative bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-3xl p-7 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
          >

            {/* Top Gradient Accent */}
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${t.color}`} />

            {/* Icon */}
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${t.color} flex items-center justify-center shadow-md mb-5`}>
              <t.icon className="w-7 h-7 text-white" />
            </div>

            {/* Title */}
            <h3 className="text-xl font-bold text-foreground mb-5">
              {t.title}
            </h3>

            {/* Treatments List */}
            <ul className="space-y-3">
              {t.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-muted-foreground"
                >

                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 mt-[2px] flex-shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </span>

                  {item}

                </li>
              ))}
            </ul>

            {/* Hover Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-primary/5 blur-2xl" />

          </div>
        ))}

      </div>

    </div>

  </section>
);

export default TreatmentsSection;