import Link from "next/link";

const quickLinks = ["Home", "Menu", "About", "Reviews", "Contact"];
const menuItems = ["BBQ & Grill", "Karahi", "Biryani", "Kebabs", "Desserts"];

const socials = [
  {
    href: "#",
    label: "Facebook",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "Instagram",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    href: "#",
    label: "Twitter / X",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    href: "https://wa.me/923214072515",
    label: "WhatsApp",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-dark-brown border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2C11 5 9 7 9 10C9 10 10.5 9 11 7.5C11 7.5 11 11 9 13C8.2 13.9 7 14.9 7 16.5C7 19.5 9.2 22 12 22C14.8 22 17 19.5 17 16.5C17 14.3 15.5 12.8 14.5 11.5C13.5 10.2 13 8.5 13 7C13 7 14 9 13.5 11C15 10 16 8 14.5 5C14.5 5 13.5 7 12 7C12.5 5.5 12 2 12 2Z"
                  fill="#D2A828"
                />
              </svg>
              <span className="text-gold font-bold text-lg tracking-widest uppercase font-serif">
                Sonehri
              </span>
            </div>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs">
              A golden dining experience in the heart of Sahiwal. Authentic BBQ &amp; traditional
              cuisine, served with love.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map(({ href, label, svg }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-gold hover:text-dark-brown transition-colors duration-200"
                >
                  {svg}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l}>
                  <Link
                    href={`#${l.toLowerCase()}`}
                    className="text-white/45 text-sm hover:text-gold transition-colors"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Our Menu
            </h3>
            <ul className="flex flex-col gap-2.5">
              {menuItems.map((item) => (
                <li key={item}>
                  <Link
                    href="#menu"
                    className="text-white/45 text-sm hover:text-gold transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <p className="text-white/45 text-xs uppercase tracking-wide mb-0.5">Phone</p>
                <a href="tel:03214072515" className="text-white/70 text-sm hover:text-gold transition-colors">
                  0321-4072515
                </a>
              </li>
              <li>
                <p className="text-white/45 text-xs uppercase tracking-wide mb-0.5">Address</p>
                <p className="text-white/70 text-sm">Main Circular Road, Sahiwal</p>
              </li>
              <li>
                <p className="text-white/45 text-xs uppercase tracking-wide mb-0.5">Hours</p>
                <p className="text-white/70 text-sm">Daily: 12 PM – 12 AM</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Sonehri Restaurant. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Sahiwal, Punjab, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
