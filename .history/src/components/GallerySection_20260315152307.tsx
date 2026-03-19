import g1 from "@/assets/gallery/gallery1.png";
import g2 from "@/assets/gallery/gallery2.png";
import g3 from "@/assets/gallery/gallery3.png";
import g4 from "@/assets/gallery/gallery4.png";
import g5 from "@/assets/gallery/gallery5.png";
import g6 from "@/assets/gallery/gallery6.png";

const images = [
  { src: g1, alt: "Hospital Exterior" },
  { src: g2, alt: "Laser Treatment Room" },
  { src: g3, alt: "Reception Desk" },
  { src: g4, alt: "Patient Waiting Area" },
  { src: g5, alt: "Pharmacy Section" },
  { src: g6, alt: "Clinic Entrance Interior" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-24 px-6 bg-gradient-to-b from-background to-muted/30">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="text-center max-w-2xl mx-auto mb-16">

          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            Gallery
          </span>

          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
            Our World-Class Facility
          </h2>

          <p className="mt-3 text-muted-foreground text-sm">
            Take a look at our modern clinic environment designed for
            comfort, safety, and advanced dermatology treatments.
          </p>

        </div>


        {/* Gallery Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {images.map((img, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-3xl shadow-lg group cursor-pointer"
            >

              {/* Image */}

              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-6">

                <div className="text-white">

                  <h3 className="font-semibold text-lg">
                    {img.alt}
                  </h3>

                  <p className="text-sm text-white/80">
                    Care Charmalaya Clinic
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default GallerySection;