import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TraditionSection from "@/components/TraditionSection";
import FeaturedCategories from "@/components/FeaturedCategories";
import CustomerFavorites from "@/components/CustomerFavorites";
import AmbianceSection from "@/components/AmbianceSection";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import LocationSection from "@/components/LocationSection";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TraditionSection />
        <FeaturedCategories />
        <CustomerFavorites />
        <AmbianceSection />
        <Testimonials />
        <CTABanner />
        <LocationSection />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
