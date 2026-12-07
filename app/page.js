import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import About from "@/components/About";
import WhyChoose from "@/components/WhyChoose";
import FeaturedProducts from "@/components/FeaturedProducts";
import Industries from "@/components/Industries";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import VideoReveal from "@/components/VideoReveal";
import Carousel from "@/components/Carousel";

export default function Home() {
  return (
   <main className="relative overflow-x-clip">
      <Hero />
      <Categories />
      <Carousel/>
      <About />
      <FeaturedProducts />
      
      <WhyChoose />
      <Industries />
      <VideoReveal />
      <Faq />
      <CTA />
    </main>
  );
}
