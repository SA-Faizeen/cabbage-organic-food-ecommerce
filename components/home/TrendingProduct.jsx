import React from "react";
import Container from "../Container";
import SlipRingScanner from "../SlipRingScanner";
import Image from "next/image";
import placeholder from "@/images/place_holder.png";

function GridItem({ title }) {
  return (
    <div
      className={`group flex w-92.5 items-center gap-x-4.75 border-b-2 border-transparent bg-white duration-300 **:transition-colors **:duration-300 hover:border-brand`}
    >
      <Image src={placeholder} alt="placeholder" className={`my-4 ml-3.25`} />
      <div className={`flex flex-col gap-y-2`}>
        <h3
          className={`font-heading text-lg font-bold text-navy group-hover:text-brand`}
        >
          {title}
        </h3>
        <div className={`flex items-center gap-2.5`}>
          <span className={`text-sm text-navy`}>$25.00</span>
          <span className={`text-xs text-brand line-through`}>$34.00</span>
        </div>
        <p className={`text-sm text-navy underline`}>Add To Cart</p>
      </div>
    </div>
  );
}

export default function TrendingProduct() {
  return (
    <section className={`bg-[#ECECEC] pt-27 pb-29.5`}>
      <Container className={`flex flex-col items-center justify-center`}>
        <h2 className={`font-heading text-5xl font-bold`}>Trending Products</h2>
        <SlipRingScanner className={`mt-5`} />
        <div className={`mt-15 grid grid-cols-3 gap-7.5`}>
          {/* Row 1 */}
          <GridItem title={"Naturel Olive Sliced"} />
          <GridItem title={"Fresh Orange Sliced"} />
          <GridItem title={"Pure Beef Meats"} />
          {/* Row 2 */}
          <GridItem title={"Naturel Pop Corns"} />
          <GridItem title={"Oily Dry Beans"} />
          <GridItem title={"Red Toamto slice"} />
          {/* Row 3 */}
          <GridItem title={"Naturel Olive Sliced"} />
          <GridItem title={"Biona Fatty Acides"} />
          <GridItem title={"Creamy Biscuites"} />
        </div>
      </Container>
    </section>
  );
}
