import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import bbqImg from "@/images/honey_wings.jpg";
import riceImg from "@/images/biryani.jpg";
import dessertImg from "@/images/butter_scoth_cake.jpg";

const categories = [
  {
    tag: "Speciality",
    title: "BBQ & Grill",
    desc: "Slow-charred meats, tender kebabs, and smoky tikkas cooked to perfection on a live flame.",
    image: bbqImg,
    href: "#menu",
  },
  {
    tag: "Comfort Food",
    title: "Food & Rice",
    desc: "Hearty biryanis, creamy karahi, and freshly baked breads that feel like home.",
    image: riceImg,
    href: "#menu",
  },
  {
    tag: "Sweet Endings",
    title: "Desserts & More",
    desc: "Warm gajar halwa, creamy kheer, and signature sweet treats to end your meal right.",
    image: dessertImg,
    href: "#menu",
  },
];

export default function FeaturedCategories() {
  return (
    <section id="menu" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            What We Serve
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-brown mt-3">
            Featured Categories
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gold" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group bg-dark-brown rounded-2xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              {/* Content */}
              <div className="p-6">
                <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold bg-gold/15 border border-gold/30 px-3 py-1 rounded-full mb-4">
                  {cat.tag}
                </span>
                <h3 className="font-serif text-xl font-bold text-white mb-2">{cat.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed mb-5">{cat.desc}</p>
                <Link
                  href={cat.href}
                  className="inline-flex items-center gap-2 text-gold text-sm font-semibold hover:gap-3 transition-all duration-200"
                >
                  Explore Menu <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
