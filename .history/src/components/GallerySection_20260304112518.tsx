import g1 from "@/assets/gallery/gallery1.png";
import g2 from "@/assets/gallery/gallery2.png";
import g3 from "@/assets/gallery/gallery3.png";
import g4 from "@/assets/gallery/gallery4.png";
import g5 from "@/assets/gallery/gallery5.png";
import g6 from "@/assets/gallery/gallery6.png";

const images = [
  { src: g1, alt: "Clinic Reception" },
  { src: g2, alt: "Laser Treatment Room" },
  { src: g3, alt: "Treatment Area" },
  { src: g4, alt: "Consultation Room" },
  { src: g5, alt: "Waiting Area" },
  { src: g6, alt: "Treatment Room" },
];

const GallerySection = () => (
  <section id="gallery" className="section-padding bg-section">
    <div className="container mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-primary font-semibold text-sm tracking-widest uppercase">Gallery</span>
        <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">Our World-Class Facility</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {images.map((img, i) => (
          <div key={i} className="rounded-2xl overflow-hidden shadow-lg group">
            <img src={img.src} alt={img.alt} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
