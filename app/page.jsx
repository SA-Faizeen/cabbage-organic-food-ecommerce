import KnowMore from "@/components/KnowMore";
import Hero from "@/components/home/Hero";
import OurProducts from "@/components/home/OurProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TodaysHotDeal from "@/components/home/TodaysHotDeals";
import TrendingProducts from "@/components/home/TrendingProducts";
import Video from "@/components/home/Video";
import ProductFacilities from "@/components/home/ProductFacilities";
import TrendingProduct from "@/components/home/TrendingProduct";
import ClientTestimonial from "@/components/ClientTestimonial";
import Blog from "@/components/Blog";

export default function Home() {
  return (
    <main>
      <Hero />
      <KnowMore />
      <WhyChooseUs />
      <OurProducts />
      <TodaysHotDeal />
      <TrendingProducts />
      <Video />
      <ProductFacilities />
      <TrendingProduct />
      <ClientTestimonial />
      <Blog />
    </main>
  );
}
