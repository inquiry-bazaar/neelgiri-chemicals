import Hero from "@/components/Hero";
import Categories from "@/components/FeaturedProduct";
import About from "@/components/About";
import WhyChoose from "@/components/WhyChoose";
import Industries from "@/components/Industries";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import VideoReveal from "@/components/VideoReveal";
import Carousel from "@/components/Carousel";
import FeaturedProduct from "@/components/FeaturedProduct";
import CategoriesP from "@/components/CategoriesP";
import PCTA from "@/components/PCTA";

export default function Home() {
  return (
   <main className="relative overflow-x-clip">
      <Hero />
      <FeaturedProduct/>
      <Carousel/>
      <About />
      <CategoriesP />
      <PCTA/>
      <WhyChoose />
      <Industries />
      <VideoReveal />
      <Faq />
      {/* <CTA /> */}
    </main>
  );
}
