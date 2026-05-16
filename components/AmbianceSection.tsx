import Image from "next/image";
import Link from "next/link";
import ambience1 from "@/images/ambience_1.jpg";
import ambience2 from "@/images/ambience_2.jpg";
import ambience3 from "@/images/ambience_3.jpg";
import mutton_thaal from "@/images/mutton_thaal.jpg";

const photos = [
  { src: ambience1, alt: "Sonehri Restaurant dining area" },
  { src: ambience2, alt: "Sonehri Restaurant ambiance" },
  { src: ambience3, alt: "Sonehri Restaurant atmosphere" },
  { src: mutton_thaal, alt: "Signature dish at Sonehri Restaurant" },
];

export default function AmbianceSection() {
  return (
    <section className="bg-dark-brown py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            The Atmosphere
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
            Step Into the{" "}
            <span className="text-gold">Sonehri</span> Ambiance
          </h2>
          <p className="text-white/55 mt-4 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            A warm, golden setting where every table tells a story — perfect for family dinners,
            celebrations, and cosy evening meals.
          </p>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {photos.map((p) => (
            <div
              key={p.alt}
              className="relative aspect-square rounded-xl overflow-hidden group"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-dark-brown/40 group-hover:bg-dark-brown/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-gold text-dark-brown font-semibold hover:bg-gold-hover transition-colors duration-200"
          >
            Book a Table
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border-2 border-white/30 text-white hover:border-gold hover:text-gold transition-colors duration-200"
          >
            View Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
