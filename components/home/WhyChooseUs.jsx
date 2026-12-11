import React from "react";
import ChooseUsGrid from "./ChooseUsGrid";
import Container from "../Container";
import SlipRingScanner from "../SlipRingScanner";

export default function WhyChooseUs() {
  return (
    <section
      className="bg-[#F9F4EE] bg-size-[100%_auto] bg-top bg-no-repeat"
      style={{ backgroundImage: 'url("/choose_us_bg.png")' }}
    >
      <Container className="flex flex-col items-center gap-5 pt-26.75 pb-29.75">
        <h2 className="font-heading text-5xl leading-[1.21] font-bold text-ink">
          Why Choose Us
        </h2>
        <SlipRingScanner />
        <div className="mt-9.25 w-full">
          <ChooseUsGrid />
        </div>
      </Container>
    </section>
  );
}
