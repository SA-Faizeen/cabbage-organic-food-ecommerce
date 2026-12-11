import React from "react";
import Image from "next/image";
import Container from "./Container";
import aboutImage from "../images/about-img.png";

export default function KnowMore({ className = "" }) {
  return (
    <section className={`pt-54 pb-29.75`}>
      <Container className={`flex gap-13.75 ${className}`}>
        <Image src={aboutImage} alt="alt" />
        <div className={`mt-12.5`}>
          <p className={`text-[18px] text-brand`}>Know More About Shop.</p>
          <h2
            className={`w-132 font-heading text-[50px] leading-14 font-bold text-ink`}
          >
            Trusted Organic Food Store For People
          </h2>
          <p className={`mt-4 text-body`}>
            Buy natural, sustainable and chemicalfree products from local the
            country. We are a strong community of 100,000+
          </p>
          <p className={`mt-5 text-body`}>
            sellers who aspire to be good, do good, and spread goodness. We
            democratic, self-sustaining, two-sided marketplace which thrives on
            trust and is built on community and quality content.
          </p>
          <p className={`mt-14 font-pf-display font-bold`}>Jerry Henson</p>
          <span className={`block text-xs text-body`}>/ Shop Director</span>
        </div>
      </Container>
    </section>
  );
}
