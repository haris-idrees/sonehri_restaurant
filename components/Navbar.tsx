"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-dark-brown fixed inset-x-0 top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <span className="text-gold text-xl leading-none">◆</span>
            <div className="flex flex-col leading-none">
              <span className="text-gold font-extrabold text-base tracking-widest uppercase">
                SONEHRI
              </span>
              <span className="text-white/40 text-[9px] tracking-[0.3em] uppercase mt-0.5">
                Restaurant
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-white/75 hover:text-gold text-sm transition-colors duration-200"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <Link
            href="https://wa.me/923214072515?text=Hi%2C+I'd+like+to+place+an+order!"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center bg-gold text-dark-brown font-semibold text-sm px-5 py-2 rounded-full hover:bg-gold-hover transition-colors duration-200"
          >
            Order Now
          </Link>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden bg-dark-brown-2 border-t border-white/10">
          <div className="px-6 py-5 flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-white/75 hover:text-gold text-sm py-1"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="https://wa.me/923214072515"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 bg-gold text-dark-brown font-semibold text-sm px-5 py-3 rounded-full text-center"
              onClick={() => setOpen(false)}
            >
              Order Now
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
