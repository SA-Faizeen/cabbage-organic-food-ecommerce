import React from "react";
import Container from "../Container";
import Link from "next/link";
import PlayButton from "../icons/PlayButton";

export default function Video() {
  return (
    <section className={`w-full bg-[#858688] py-37.5`}>
      <Container className={`flex items-center justify-between`}>
        <div className={`flex max-w-108.5 flex-col gap-y-1.5`}>
          <p className={`text-base font-bold text-brand`}>VISIT OUR SHOP</p>
          <h2
            className={`font-heading text-[50px] leading-15.25 font-bold text-white`}
          >
            Looking For Fresh Organic Food?
          </h2>
          <p className={`mt-3.5 text-white`}>
            Cur tantas regiones barbarorum obiit, tot maria transmist summo bono
            fruitur id est voluptate barbarorum{" "}
          </p>
          <Link
            href="/contact"
            className={`mt-5.25 w-fit bg-brand px-11 py-3.5 font-bold text-white transition-colors hover:bg-brand-dark`}
          >
            Contact Us
          </Link>
        </div>
        <PlayButton />
      </Container>
    </section>
  );
}
