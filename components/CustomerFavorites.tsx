import Image from "next/image";
import mutton_thaal from "@/images/mutton_thaal.jpg";
import chicken_karahi from "@/images/chicken_karahi.jpg";
import biryani from "@/images/biryani.jpg";
import mutton_kabab from "@/images/mutton_kabab.jpg";
import honey_wings from "@/images/honey_wings.jpg";
import zinger_burger from "@/images/zinger_burger.jpg";
import chowmein from "@/images/chowmein.jpg";
import pulao from "@/images/pulao.jpg";

const favorites = [
  { name: "Mutton Thaal", price: "Rs. 2,200", image: mutton_thaal },
  { name: "Chicken Karahi", price: "Rs. 1,200", image: chicken_karahi },
  { name: "Biryani", price: "Rs. 400", image: biryani },
  { name: "Mutton Kabab", price: "Rs. 750", image: mutton_kabab },
  { name: "Honey Wings", price: "Rs. 650", image: honey_wings },
  { name: "Zinger Burger", price: "Rs. 350", image: zinger_burger },
  { name: "Chowmein", price: "Rs. 300", image: chowmein },
  { name: "Pulao", price: "Rs. 350", image: pulao },
];

export default function CustomerFavorites() {
  return (
    <section className="bg-cream py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            Most Ordered
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-dark-brown mt-3">
            Customer Favorites
          </h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gold" />
        </div>

        {/* Scroll row */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:-mx-6 sm:px-6 lg:grid lg:grid-cols-8 lg:overflow-visible lg:pb-0">
          {favorites.map((item) => (
            <div
              key={item.name}
              className="flex-shrink-0 w-40 snap-start lg:w-auto group cursor-pointer"
            >
              <div className="relative w-36 h-36 lg:w-full lg:aspect-square rounded-full overflow-hidden bg-white border-4 border-white shadow-md group-hover:border-gold transition-colors duration-200 mx-auto">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="160px"
                />
              </div>
              <div className="mt-3 text-center">
                <p className="font-semibold text-dark-brown text-sm">{item.name}</p>
                <p className="text-gold text-sm font-bold mt-0.5">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
