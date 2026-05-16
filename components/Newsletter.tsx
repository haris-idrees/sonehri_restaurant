"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="bg-dark-brown py-16 lg:py-20 border-t border-white/10">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-gold text-sm font-semibold tracking-widest uppercase">
          Stay in the Loop
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-3">
          Get Special Offers &amp; New Menu Updates
        </h2>
        <p className="text-white/50 mt-3 text-sm sm:text-base max-w-md mx-auto">
          Subscribe and be the first to hear about seasonal menus, exclusive deals, and events.
        </p>

        {submitted ? (
          <div className="mt-8 inline-flex items-center gap-2 bg-gold/15 border border-gold/40 text-gold px-6 py-3 rounded-full text-sm font-semibold">
            ✓ You&apos;re subscribed — watch your inbox!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder:text-white/35 rounded-full px-5 py-3 text-sm outline-none focus:border-gold transition-colors"
            />
            <button
              type="submit"
              className="flex-shrink-0 inline-flex items-center justify-center gap-2 bg-gold text-dark-brown font-semibold text-sm px-6 py-3 rounded-full hover:bg-gold-hover transition-colors duration-200"
            >
              Subscribe <Send size={14} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
