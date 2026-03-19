import { useState } from "react";
import { Sparkles, Scissors, Zap, Check } from "lucide-react";

const treatments = [
  {
    id: "skin",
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
  },
  {
    id: "hair",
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
  },
  {
    id: "laser",
    icon: Zap,
    title: "Laser Treatments",
    items: [
      "Laser Hair Removal",
      "Skin Resurfacing",
      "Scar Removal",
      "Pigmentation Removal",
      "Tattoo Removal",
    ],
  },
];

const TreatmentsSection = () => {
  const [activeTab, setActiveTab] = useState("skin");

  const activeTreatment = treatments.find((t) => t.id === activeTab);

  return (
    <section id="treatments" className="section-padding bg-section">

      <div className="container mx-auto">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">

          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            Our Treatments
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            Advanced Dermatology Solutions
          </h2>

          <p className="mt-4 text-muted-foreground">
            Comprehensive skin, hair, and laser treatments using the latest
            dermatological technology and medical expertise.
          </p>

        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-10 flex-wrap">

          {treatments.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300
              
              ${
                activeTab === t.id
                  ? "bg-primary text-white shadow-lg"
                  : "bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 text-foreground hover:bg-primary/10"
              }`}
            >
              <t.icon
                className={`w-5 h-5 transition-transform duration-300 ${
                  activeTab === t.id ? "animate-pulse" : ""
                }`}
              />

              {t.title}
            </button>
          ))}

        </div>

        {/* Treatment Content Panel */}
        <div className="max-w-4xl mx-auto bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-3xl p-8 md:p-10 shadow-xl transition-all duration-500">

          <div className="flex items-center gap-4 mb-6">

            <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center shadow-md">
              <activeTreatment.icon className="w-7 h-7 text-white animate-pulse" />
            </div>

            <h3 className="text-2xl font-bold text-foreground">
              {activeTreatment.title}
            </h3>

          </div>

          {/* Treatments Grid */}
          <div className="grid sm:grid-cols-2 gap-4">

            {activeTreatment.items.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 bg-primary/5 rounded-xl px-4 py-3 text-sm text-foreground"
              >

                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-primary" />
                </div>

                {item}

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default TreatmentsSection;