import React from "react";
import Container from "./Container";
import SlipRingScanner from "./SlipRingScanner";
import placeholder from "@/images/featured_item_placeholder.png";
import Image from "next/image";
import Eyecon from "./icons/Eyecon";
import Calendar from "./icons/Calendar";
import Link from "next/link";
import ChevronRight from "./icons/ChevronRight";

function BlogCard({ title }) {
  const metadataText = "text-sm text-mute";
  return (
    <div
      className={`group flex w-92.5 flex-col justify-center gap-y-5.75 shadow-[0px_3px_27px_rgba(48,63,142,0.161)] **:transition-colors **:duration-300`}
    >
      <Image
        src={placeholder}
        alt=""
        className="mt-3 mr-4 ml-3.5"
        width={340}
        height={277}
      />
      <div className="pr-4.5 pb-7 pl-3.5">
        <div className={`flex items-center`}>
          <div className="flex items-center gap-x-1.5">
            <Eyecon />
            <span className={metadataText}>238 Views</span>
            <span className="text-brand/50">|</span>
            <Calendar />
            <span className={metadataText}>July 27, 2020</span>
          </div>
        </div>
        <h2 className="mt-3.25 mb-5.25 font-heading text-[24px] font-bold text-ink group-hover:text-brand">
          {title}
        </h2>
        <p className={`mb-5.75 text-sm text-mute`}>
          Owt to do with me cracking goal arse over tit cup of tea brolly in my
          flat victoria sponge cup of
        </p>
        <Link
          href="/blog"
          className={`flex items-center gap-1 text-base font-bold text-ink group-hover:text-brand`}
        >
          Read More
          <ChevronRight />
        </Link>
      </div>
    </div>
  );
}

export default function Blog({ className = "" }) {
  return (
    <section className={`pb-30 ${className}`}>
      <Container className={`flex flex-col items-center justify-center`}>
        <h1 className={`mb-5 font-heading text-5xl font-bold text-ink`}>
          Leatest Blog
        </h1>
        <SlipRingScanner className={`mb-14.5`} />
        <div className="grid grid-cols-3 gap-x-7.5">
          <BlogCard title="Pure is the most healthy and most nourishing food" />
          <BlogCard title="Nature's Path Organic Food Blog is a place to find" />
          <BlogCard title="Organics is a hair care brand known for its focus on inco" />
        </div>
      </Container>
    </section>
  );
}
