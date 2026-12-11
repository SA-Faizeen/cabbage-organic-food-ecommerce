import React from "react";
import Container from "./Container";
import { FaAngleRight } from "react-icons/fa";
import ArrowRight from "./icons/ArrowRight";
import Image from "next/image";
import cinnamon from "@/images/cinnamon.png";

export default function PageBanner({ page, title=page }) {
  return (
    <section className={`relative flex bg-[#F7F5EB] py-37.5`}>
      <Container className={`flex flex-col gap-y-2.5`}>
        <h1 className={`font-heading text-[55px] font-bold text-ink`}>
          {title}
        </h1>
        <p className={`flex items-center gap-x-2`}>
          Home <ArrowRight /> {page}
        </p>
        <Image
          src={cinnamon}
          alt="cinnamon"
          className={`absolute bottom-2 left-11.25`}
        />
      </Container>
    </section>
  );
}
