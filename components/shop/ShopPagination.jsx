import React from "react";
import Container from "../Container";
import { LuMoveLeft, LuMoveRight } from "react-icons/lu";

export function PaginationButtons() {
  const arrowClass = `cursor-pointer text-[#b3b3b3] hover:text-brand`;
  const numbersClass = `size-10 font-bold cursor-pointer rounded-full px-3.75 py-2.25 text-[#6D708D] transition-colors hover:bg-brand hover:text-white`;
  return (
    <div className={`flex items-center gap-x-5`}>
      <LuMoveLeft strokeWidth={2} className={arrowClass} />
      <span className={numbersClass}>1</span>
      <span className={numbersClass}>2</span>
      <span className={numbersClass}>3</span>
      <span className={numbersClass}>4</span>
      <LuMoveRight strokeWidth={2} className={arrowClass} />
    </div>
  );
}

export default function ShopPagination() {
  return (
    <section className={`pb-29.75`}>
      <Container className={`flex justify-center`}>
        <PaginationButtons />
      </Container>
    </section>
  );
}
