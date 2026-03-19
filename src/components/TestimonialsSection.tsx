import { Star } from "lucide-react";

const testimonials = [
  { name: "Priya S.", text: "My acne cleared completely in just 3 months at CareCharmalaya. The approach is gentle yet highly effective. I’m very happy with the results and would highly recommend this treatment!", rating: 5 },
  { name: "Rahul M.", text: "The PRP treatment for hair fall gave amazing results. Professional staff and hygienic environment.", rating: 5 },
  { name: "Anjali R.", text: "Best dermatology clinic! The laser treatment for pigmentation worked wonders on my skin.", rating: 5 },
  { name: "Kiran P.", text: "Excellent care and follow-up. The doctor-recommended products are genuinely effective.", rating: 5 },
];

const TestimonialsSection = () => (
  <section className="section-padding">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">Testimonials</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">What Our Patients Say</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {testimonials.map(t => (
          <div key={t.name} className="glass-card p-6 hover-lift">
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold text-gold" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground italic leading-relaxed">"{t.text}"</p>
            <p className="mt-4 font-semibold text-sm text-foreground">{t.name}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
