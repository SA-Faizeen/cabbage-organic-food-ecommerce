import React from "react";
import Container from "../Container";
import SlipRingScanner from "../SlipRingScanner";
import Image from "next/image";
import almonds from "@/images/almonds.svg";
import fruits from "@/images/fruits.svg";
import chai from "@/images/chai.svg";
import bowl from "@/images/bowl.svg";
import recyclingBin from "@/images/recycling_bin.svg";
import shoppingBag from "@/images/shopping_bag.svg";
import img from "@/images/product_facilities_img.png";

function ProductFacilitiesItem({ title, icon }) {
  return (
    <div className={`flex items-center`}>
      <Image src={icon} className="-my-3.25 -mr-3.25" alt="icon" />
      <div className={`flex flex-col gap-y-3.25`}>
        <h3 className={`font-heading text-[22px] font-bold text-ink`}>
          {title}
        </h3>
        <p className={`w-60 text-base text-ash`}>
          Est ante in nibh mauris. Ullamcor morbi tincidunt ornare massa
        </p>
      </div>
    </div>
  );
}

function ProductFacilitiesColumn({ children }) {
  return (
    <div className={`flex flex-col justify-center gap-y-12`}>{children}</div>
  );
}

export default function ProductFacilities() {
  return (
    <section id="product-facilities" className={`py-27`}>
      <Container className={`flex flex-col items-center`}>
        <h2 className={`mb-5 font-heading text-5xl font-bold text-ink`}>
          Product Facilities
        </h2>
        <SlipRingScanner className="mb-12" />
        <div className={`flex items-center gap-x-10.75`}>
          <ProductFacilitiesColumn>
            <ProductFacilitiesItem title="Eat Healthy Food" icon={fruits} />
            <ProductFacilitiesItem title="Pesticide Free" icon={almonds} />
            <ProductFacilitiesItem title="Eat Healthy Food" icon={chai} />
          </ProductFacilitiesColumn>
          <Image src={img} alt="product_facilities_img.png" />
          <ProductFacilitiesColumn>
            <ProductFacilitiesItem
              title="Eat Healthy Food"
              icon={shoppingBag}
            />
            <ProductFacilitiesItem title="Pesticide Free" icon={bowl} />
            <ProductFacilitiesItem
              title="Eat Healthy Food"
              icon={recyclingBin}
            />
          </ProductFacilitiesColumn>
        </div>
      </Container>
    </section>
  );
}
