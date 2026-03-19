import { Star } from "lucide-react";
import { useState, useEffect } from "react";

const reviews = [
  {
    name: "Ramesh Kumar",
    text: "Excellent treatment for acne and pigmentation. The doctor explained everything clearly and the results were amazing.",
    rating: 5,
  },
  {
    name: "Sneha Reddy",
    text: "Very professional clinic with modern equipment. My laser treatment results were outstanding.",
    rating: 5,
  },
  {
    name: "Rahul Sharma",
    text: "Highly recommended skin clinic in Tanuku. Friendly staff and effective treatment.",
    rating: 5,
  },
  {
    name: "Lakshmi Devi",
    text: "I had severe hair fall and after treatment here I saw huge improvement.",
    rating: 5,
  },
];

const ReviewsSection = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const review = reviews[index];

  return (
    <section id="reviews" className="py-24 bg-muted/30">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <span className="text-primary font-semibold text-sm tracking-widest uppercase">
          Google Reviews
        </span>

        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
          What Our Patients Say
        </h2>

        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
          Trusted by thousands of patients for advanced dermatology
          treatments and ethical skin care solutions.
        </p>

        <div className="mt-14 bg-white rounded-3xl shadow-xl p-10 max-w-3xl mx-auto">

          <div className="flex justify-center mb-4">
            {Array(review.rating)
              .fill(0)
              .map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-yellow-400 fill-yellow-400"
                />
              ))}
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">
            "{review.text}"
          </p>

          <div className="mt-6 font-semibold text-foreground">
            {review.name}
          </div>

        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          ⭐ 4.9 Rating from 3000+ Google Reviews
        </p>

      </div>
    </section>
  );
};

export default ReviewsSection;