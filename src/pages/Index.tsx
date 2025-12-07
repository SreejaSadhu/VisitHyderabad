import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import ExploreSection from "@/components/home/ExploreSection";
import FeaturedSection from "@/components/home/FeaturedSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ExploreSection />
        <FeaturedSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
