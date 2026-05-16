import { Truck, Flame, Clock } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    desc: "Free home delivery across Sahiwal — no minimum order.",
  },
  {
    icon: Flame,
    title: "BBQ Restaurant",
    desc: "Authentic charcoal BBQ with over a decade of craft and tradition.",
  },
  {
    icon: Clock,
    title: "Open Daily",
    desc: "Serving from noon until midnight, seven days a week.",
  },
];

export default function TraditionSection() {
  return (
    <section id="about" className="bg-cream py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 items-start">
          {/* Left: Text */}
          <div className="flex-1 lg:max-w-lg">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">
              Our Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-brown mt-3 leading-tight">
              A Taste of Tradition,
              <br />
              <span className="relative inline-block">
                Crafted with Love.
                <span
                  className="absolute left-0 -bottom-1 h-1 w-full rounded-full bg-gold"
                  aria-hidden="true"
                />
              </span>
            </h2>
            <p className="text-dark-brown/60 mt-8 leading-relaxed text-base sm:text-lg">
              Sonehri Restaurant was born from a deep love of food and family. Every recipe we
              serve carries the warmth of generations — slow-cooked, carefully spiced, and
              finished over a live flame. We believe great food is the heart of every great
              gathering.
            </p>
            <p className="text-dark-brown/60 mt-4 leading-relaxed text-base sm:text-lg">
              From our signature BBQ platters to tender kebabs and freshly baked naan, each
              dish is made to order so it reaches your table — or your door — at its very best.
            </p>
          </div>

          {/* Right: Feature cards */}
          <div className="flex-1 w-full flex flex-col gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-5 bg-white rounded-2xl p-6 shadow-sm border border-dark-brown/5 hover:shadow-md transition-shadow"
              >
                <span className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                  <Icon size={22} className="text-gold" />
                </span>
                <div>
                  <h3 className="font-semibold text-dark-brown text-base">{title}</h3>
                  <p className="text-dark-brown/55 text-sm mt-1 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
