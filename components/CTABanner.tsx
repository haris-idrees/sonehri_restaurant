import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="bg-gold py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Text */}
          <div className="text-center lg:text-left">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-brown leading-tight">
              Order Now,{" "}
              <span className="block">Free Delivery in Sahiwal</span>
            </h2>
            <p className="text-dark-brown/65 mt-3 text-base sm:text-lg max-w-md mx-auto lg:mx-0">
              Call us or order on WhatsApp — your favourite BBQ is just minutes away.
            </p>
            <div className="flex items-center gap-3 justify-center lg:justify-start mt-5">
              <Phone size={20} className="text-dark-brown flex-shrink-0" />
              <a
                href="tel:03214072515"
                className="text-dark-brown font-bold text-xl sm:text-2xl hover:underline"
              >
                0321-4072515
              </a>
            </div>
          </div>

          {/* Button */}
          <Link
            href="https://wa.me/923214072515?text=Hi%2C+I'd+like+to+place+an+order!"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-3 bg-dark-brown text-white font-semibold text-base px-8 py-4 rounded-full hover:bg-dark-brown-2 transition-colors duration-200 shadow-lg"
          >
            <MessageCircle size={20} />
            Order on WhatsApp
          </Link>
        </div>
      </div>
    </section>
  );
}
