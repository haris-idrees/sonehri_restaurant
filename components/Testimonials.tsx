import { Star } from "lucide-react";

const reviews = [
  {
    name: "Ahmed Raza",
    role: "Regular Customer",
    text: "The BBQ here is absolutely unmatched. I've tried every restaurant in Sahiwal and Sonehri is miles ahead. The tikka is perfectly spiced every single time.",
    rating: 5,
  },
  {
    name: "Fatima Malik",
    role: "Food Blogger",
    text: "Cosy ambiance, quick service, and food that genuinely feels made with love. The mutton karahi is a must-try — rich, fragrant, and the naan is always fresh.",
    rating: 5,
  },
  {
    name: "Usman Tariq",
    role: "Local Resident",
    text: "Ordered delivery for a family gathering. Everything arrived hot and on time. The BBQ platter was the highlight of the evening. Will order again for sure!",
    rating: 5,
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={15}
          className={i < count ? "text-gold fill-gold" : "text-white/20"}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            What People Say
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-brown mt-3">
            Loved by 2,637+ Customers
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} className="text-gold fill-gold" />
            ))}
            <span className="text-dark-brown/60 text-sm ml-2">4.9 / 5 average rating</span>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="bg-cream rounded-2xl p-6 lg:p-8 border border-dark-brown/5 hover:shadow-lg transition-shadow"
            >
              <StarRow count={r.rating} />
              <p className="text-dark-brown/70 text-sm sm:text-base leading-relaxed mt-4 mb-6">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 border-t border-dark-brown/10 pt-4">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold font-bold text-sm">{r.name[0]}</span>
                </div>
                <div>
                  <p className="font-semibold text-dark-brown text-sm">{r.name}</p>
                  <p className="text-dark-brown/45 text-xs">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
