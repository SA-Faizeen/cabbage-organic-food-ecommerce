import Container from "../Container";
import { Tabs } from "../ui/tabs";
import ProductGrid from "../ProductsGrid";
import SlipRingScanner from "../SlipRingScanner";

const tabs = [
  { title: "Food & Drinks", value: "food-drinks" },
  { title: "Vegetables", value: "vegetables" },
  { title: "Dried Foods", value: "dried-foods" },
  { title: "Bread & Cake", value: "bread-cake" },
  { title: "Fish & meat", value: "fish-meat" },
];

export default function OurProducts() {
  return (
    <section>
      <Container className="flex flex-col items-center gap-5 pt-26.25 pb-30">
        <h2 className="font-heading text-5xl leading-[1.21] font-bold text-ink">
          Our Products
        </h2>
        <SlipRingScanner />

        <Tabs
          tabs={tabs}
          containerClassName="mt-8.75 w-fit rounded-full border border-[#e6f0cc]"
          tabClassName="h-12 w-42.5 text-lg"
        />

        <div className="mt-7.5 w-full">
          <ProductGrid />
        </div>
      </Container>
    </section>
  );
}
