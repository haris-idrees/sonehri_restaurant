import Link from "next/link";

const stats = [
  { value: "9.2K+", label: "Followers" },
  { value: "2,637", label: "Reviews" },
  { value: "88%", label: "Recommend" },
  { value: "Free", label: "Delivery" },
];

export default function HeroSection() {
  return (
    <section className="bg-dark-brown pt-16 flex flex-col min-h-screen">
      {/* Main hero */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 lg:py-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

        {/* Left: Text */}
        <div className="flex-1 text-left">
          {/* Gold accent line */}
          <div className="w-10 h-0.5 bg-gold mb-5" />

          <p className="text-gold text-xs sm:text-sm font-semibold tracking-widest uppercase mb-5">
            We Serve the Taste You Love!
          </p>

          <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.05] mb-6">
            A Golden Dining
            <br />
            Experience
          </h1>

          <p className="text-white/60 text-base sm:text-lg max-w-md mb-10 leading-relaxed">
            Enjoy our signature BBQ, chilled beverages, and warm ambiance.
            Now serving Sahiwal&apos;s finest flavors at Multan Road, near bypass.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#menu"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-gold text-dark-brown font-semibold hover:bg-gold-hover transition-colors duration-200"
            >
              Explore Menu
            </Link>
            <Link
              href="https://wa.me/923214072515?text=Hi%2C+I'd+like+to+place+an+order!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/25 text-white hover:border-gold hover:text-gold transition-colors duration-200"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Order
            </Link>
          </div>
        </div>

        {/* Right: OUTER wrapper card containing 3 inner cards */}
        <div className="w-full max-w-sm lg:max-w-md flex-shrink-0 bg-dark-brown-2 rounded-3xl p-4 flex flex-col gap-4">
          {/* Inner main card — emoji + label */}
          <div className="bg-dark-brown/60 rounded-2xl px-6 pt-8 pb-6 flex flex-col">
            <div className="flex items-center justify-center py-8">
              <span className="text-8xl select-none" role="img" aria-label="BBQ meat">🍖</span>
            </div>
            <div className="mt-2">
              <p className="text-gold font-bold text-2xl font-serif">BBQ &amp; Grill</p>
              <p className="text-white/50 text-sm mt-1">Signature Dishes</p>
            </div>
          </div>

          {/* Two info sub-cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-dark-brown/60 rounded-2xl p-4">
              <p className="text-gold text-sm font-bold mb-1">⭐ 88% Recommend</p>
              <p className="text-white/70 text-xs">2,637 Happy Customers</p>
              <p className="text-white/40 text-xs mt-0.5">Top Rated in Sahiwal</p>
            </div>
            <div className="bg-dark-brown/60 rounded-2xl p-4">
              <p className="text-gold text-sm font-bold mb-1">🛵 Free Delivery</p>
              <p className="text-white/70 text-xs">0321-4072515</p>
              <p className="text-white/40 text-xs mt-0.5">11AM – 10PM Daily</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar — gold background */}
      <div className="bg-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-dark-brown/20">
            {stats.map((s) => (
              <div key={s.label} className="py-5 px-4 flex items-center justify-center gap-2">
                <span className="text-dark-brown text-sm font-bold">◆</span>
                <span className="text-dark-brown font-bold text-sm sm:text-base">
                  {s.value} {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
