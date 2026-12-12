import cardPlaceholder from "@/images/card_placeholder.png";
import Image from "next/image";
import StarsRow from "./StarsRow";
import { BsCart3 } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { FiZoomIn } from "react-icons/fi";

export function ProductsGridItem({ label, price }) {
  return (
    <div
      className={`flex flex-col shadow-[0px_3px_21px_rgba(55,55,213,0.071)] transition-[shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0px_7px_21px_rgba(55,55,213,0.141)]`}
    >
      <div className="group relative">
        <Image src={cardPlaceholder} alt="product" />
        <div className="absolute absolute-center flex gap-x-2.75">
          <BsCart3 className="card-icon" />
          <FaRegHeart className="card-icon" />
          <FiZoomIn className="card-icon" />
        </div>
      </div>
      <div className={`flex flex-col items-center p-[19px_56px_18px_68px]`}>
        <StarsRow />
        <h3
          className={`text-center font-heading text-base font-bold text-navy`}
        >
          {label}
        </h3>
        <p className={`mt-1 text-sm text-navy`}>{price}</p>
      </div>
    </div>
  );
}

export default function ProductsGrid() {
  return (
    <div className={`grid grid-cols-4 gap-7.5`}>
      <ProductsGridItem label="Juicy Orange Pack" />
      <ProductsGridItem label="syzygium malacce" />
      <ProductsGridItem label="Dried Fruit Mix" />
      <ProductsGridItem label="Brown Apples" />
      <ProductsGridItem label="Dried Fruit Mix" />
      <ProductsGridItem label="Tomato Fruits" />
      <ProductsGridItem label="Dragon Fruits" />
      <ProductsGridItem label="Yellow papyaa" />
    </div>
  );
}
