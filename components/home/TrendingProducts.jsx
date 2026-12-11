import Image from "next/image";
import Container from "../Container";
import SlipRingScanner from "../SlipRingScanner";
import bannerOne from "@/images/trending_banner_1.png";
import bannerTwo from "@/images/trending_banner_2.png";
import placeholder from "@/images/featured_item_placeholder.png";
import { IoIosStar } from "react-icons/io";

function Banners() {
  return (
    <div className="flex flex-col gap-7.5">
      <Image src={bannerOne} alt="mango" />
      <Image src={bannerTwo} alt="lemon and orange juice" />
    </div>
  );
}

function GridItem({ title, category, price, rating = 4 }) {
  return (
    <div className="flex flex-col gap-y-4 rounded-[5px] border border-[#A6A6C7]/50">
      <Image
        src={placeholder}
        alt={title}
        className="m-[8.66px_8.32px_0px_8.88px]"
      />
      <div className="flex flex-col gap-y-2.25 px-3.75">
        <p className="font-rubi text-[11px] leading-3.25 text-mute">
          {category}
        </p>
        <h3 className="pb-1.5 font-heading text-base leading-[1.2] text-ink">
          {title}
        </h3>
        <div className="flex gap-x-3.25">
          <span className="text-sm text-[#283C54]">{price}</span>
          <div
            role="img"
            aria-label={`${rating} out of 5 stars`}
            className="flex gap-1.25"
          >
            {Array.from({ length: 5 }, (_, i) => (
              <IoIosStar
                key={i}
                aria-hidden="true"
                className={i < rating ? "text-star" : "text-star-gray"}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const products = [
  {
    title: "Orange & Tomato",
    category: "Health & Protin",
    price: "$32.00",
    rating: 4,
  },
  {
    title: "Medical Blue Suit",
    category: "Health & Protin",
    price: "$32.00",
    rating: 4,
  },
  {
    title: "Guava Fruits Juice",
    category: "Health & Protin",
    price: "$32.00",
    rating: 4,
  },
  {
    title: "Banana Fruits Oil",
    category: "Health & Protin",
    price: "$32.00",
    rating: 4,
  },
  {
    title: "Fresh Papaya Juice",
    category: "Health & Protin",
    price: "$32.00",
    rating: 4,
  },
  {
    title: "Tasty Strawberry",
    category: "Health & Protin",
    price: "$32.00",
    rating: 4,
  },
];

function ProductsGrid() {
  return (
    <div className="grid auto-rows-fr grid-cols-3 gap-7.5">
      {products.map((product, i) => (
        <GridItem key={i} {...product} />
      ))}
    </div>
  );
}

export default function TrendingProducts() {
  return (
    <section className="py-26.25 pb-30">
      <Container className="flex flex-col items-center gap-y-5">
        <h2 className="font-heading text-[48px] font-bold text-ink">
          Trending Products
        </h2>
        <SlipRingScanner />
        <div className="flex gap-x-7.5">
          <Banners />
          <ProductsGrid />
        </div>
      </Container>
    </section>
  );
}
