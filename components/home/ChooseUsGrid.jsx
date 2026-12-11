import React from "react";
import IconBg from "../icons/IconBG";
import OrganicFoodIcon from "../icons/OrganicFoodIcon";

function GridItem({ title, Icon }) {
  return (
    <div className="group bg-white p-[56px_50px_53px_62px] text-ink drop-shadow-[0px_0px_15px_rgba(58,66,110,0.078)] transition-colors duration-500 **:transition-colors **:duration-500 hover:bg-brand hover:text-white">
      <div className="flex gap-x-6.25">
        <div className="relative flex h-20.25 w-20 shrink-0 items-center justify-center">
          <IconBg className="absolute inset-0 size-full text-brand group-hover:text-white" />
          <Icon className="relative text-white group-hover:text-brand" />
        </div>
        <div className="flex flex-col">
          <h3 className="font-heading text-[22px] leading-tight font-bold">
            {title}
          </h3>
          <p className="mt-3.5 font-grid-subtitle text-base leading-[1.8] text-grid-subtitle group-hover:text-white">
            Lorem ipsum dolor sit amet, consectetur adipisic do eiusmod tempor
            incididunt ut labore et
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ChooseUsGrid() {
  return (
    <div className={`mt-14 grid grid-cols-2 gap-7.5`}>
      <GridItem title="Eat More Healthfully" Icon={OrganicFoodIcon} />
      <GridItem title="Curated Products" Icon={OrganicFoodIcon} />
      <GridItem title="Pesticide Free Goods" Icon={OrganicFoodIcon} />
      <GridItem title="Flexibility Returns" Icon={OrganicFoodIcon} />
    </div>
  );
}
