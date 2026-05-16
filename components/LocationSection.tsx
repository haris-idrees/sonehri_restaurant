import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function LocationSection() {
  return (
    <section id="contact" className="bg-cream py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-brown leading-tight">
            Find Your Way to
            <br />
            <span className="text-gold">Sonehri Restaurant</span>
          </h2>
          <p className="text-dark-brown/55 mt-3 text-sm sm:text-base">
            Conveniently located on Multan Road, near the bypass.
            <br />
            Dine in, take away, or get free delivery.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
          {/* Info cards — 2-column grid matching Figma */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:w-[480px] flex-shrink-0 content-start">
            {/* Address */}
            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-dark-brown/5 shadow-sm">
              <span className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-red-500" />
              </span>
              <div>
                <p className="font-semibold text-dark-brown text-sm mb-1">Address</p>
                <p className="text-dark-brown/60 text-sm leading-relaxed">
                  Multan Road, near bypass,<br />Sahiwal, Pakistan 57000
                </p>
              </div>
            </div>

            {/* Phone & WhatsApp */}
            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-dark-brown/5 shadow-sm">
              <span className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-blue-500" />
              </span>
              <div>
                <p className="font-semibold text-dark-brown text-sm mb-1">Phone &amp; WhatsApp</p>
                <a href="tel:03214072515" className="block text-dark-brown/60 text-sm hover:text-gold transition-colors">
                  0321-4072515
                </a>
                <a href="https://wa.me/923214072515" className="block text-dark-brown/60 text-sm hover:text-gold transition-colors">
                  +92 321 4072515
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-dark-brown/5 shadow-sm">
              <span className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-yellow-600" />
              </span>
              <div>
                <p className="font-semibold text-dark-brown text-sm mb-1">Email</p>
                <a
                  href="mailto:info@sonehrirestaurant.org"
                  className="text-dark-brown/60 text-sm hover:text-gold transition-colors break-all"
                >
                  info@sonehrirestaurant.org
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-dark-brown/5 shadow-sm">
              <span className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center flex-shrink-0">
                <Clock size={18} className="text-orange-500" />
              </span>
              <div>
                <p className="font-semibold text-dark-brown text-sm mb-1">Opening Hours</p>
                <p className="text-dark-brown/60 text-sm">Open daily</p>
                <p className="text-dark-brown/60 text-sm">11:00 AM – 10:00 PM</p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="flex-1 min-h-72 lg:min-h-[360px] rounded-2xl overflow-hidden relative">
            <iframe
              title="Sonehri Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108947.7!2d72.979!3d30.684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x392182b95d1fd3e7%3A0x48ba38c6df95c95e!2sSahiwal%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000"
              width="100%"
              height="100%"
              className="absolute inset-0 w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
