"use client"

import { BsGridFill } from "react-icons/bs";
import { FaListUl } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import { PiMagnifyingGlassLight } from "react-icons/pi";
import Container from "../Container";

function SelectBox({ label, value, className }) {
  return (
    <button
      type="button"
      aria-label={`${label}: ${value}`}
      className={`flex items-center justify-between border border-[#9C9FB7] bg-white text-xs text-[#9C9FB7] ${className}`}
    >
      <span>{value}</span>
      <FiChevronDown className="text-sm" />
    </button>
  );
}

const viewButtonClass =
  "flex h-7.5 w-8 cursor-pointer items-center justify-center bg-white text-deep shadow-[0_3px_10px_rgba(0,0,0,0.06)]";

export default function ShopUpperContent({ view, onViewChange }) {
  return (
    <section className={`pt-28.25 pb-14.25`}>
      <Container className="flex items-start justify-between">
        <div>
          <h1 className="font-heading text-[25px] leading-[1.2] font-bold text-ink">
            Organic Fresh Food Fresh Juices
          </h1>
          <p className="mt-3.75 text-[15px] leading-5 text-ash">
            About 9,620 results (0.62 seconds)
          </p>
        </div>

        <div className="mt-4.5 flex h-7.75 items-center gap-x-5.75">
          <div className="flex items-center gap-x-2.75">
            <span className="font-label text-base leading-6 text-deep">
              Per Page:
            </span>
            <SelectBox
              label="Items per page"
              value="12"
              className="h-6.25 w-11.25 px-2.25"
            />
          </div>

          <div className="flex items-center gap-x-2.75">
            <span className="font-label text-base leading-6 text-deep">
              Sort By:
            </span>
            <SelectBox
              label="Sort by"
              value="Best Match"
              className="h-7 w-28 px-4.25"
            />
          </div>

          <div className="flex gap-x-2.75">
            <button
              type="button"
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              onClick={() => onViewChange("grid")}
              className={`${viewButtonClass} aria-pressed:bg-brand aria-pressed:text-white`}
            >
              <BsGridFill />
            </button>
            <button
              type="button"
              aria-label="List view"
              aria-pressed={view === "list"}
              onClick={() => onViewChange("list")}
              className={`${viewButtonClass} aria-pressed:bg-brand aria-pressed:text-white`}
            >
              <FaListUl />
            </button>
          </div>

          <div role="search" className="ml-0.75 flex h-7.75 w-49 bg-[#F4F4F4]">
            <input
              type="text"
              aria-label="Search"
              placeholder="Search"
              className="min-w-0 flex-1 bg-transparent pl-3.5 text-sm outline-none placeholder:text-[#797D95]"
            />
            <button
              type="button"
              aria-label="Search"
              className="flex h-full w-10 items-center justify-center bg-brand text-sm text-white transition-colors hover:bg-brand-dark"
            >
              <PiMagnifyingGlassLight />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
