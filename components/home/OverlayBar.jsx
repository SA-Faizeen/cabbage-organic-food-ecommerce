import React from "react";
import Image from "next/image";
import BarIcon from "../icons/BarIcon";

function OverlayBarItem({ icon, label }) {
  return (
    <div className="flex flex-col gap-2.5">
      <Image src={`/${icon}.svg`} alt="" width={46} height={46} />
      <p className="font-heading text-[22px] font-bold text-ink">{label}</p>
      <p className="text-base text-muted">On all orders over $75.00</p>
    </div>
  );
}

export default function OverlayBar() {
  return (
    <div
      className={`flex justify-around rounded-xl bg-white px-16.25 py-5.75 shadow-[0px_10px_24px_rgba(58,56,75,0.059)]`}
    >
      <OverlayBarItem icon="vegetables" label="Curated Products" />
      <BarIcon />
      <OverlayBarItem icon="reel" label="Handmade" />
      <BarIcon />
      <OverlayBarItem icon="branch" label="100% Natural" />
      <BarIcon />
      <OverlayBarItem icon="truck" label="Shipping" />
    </div>
  );
}
