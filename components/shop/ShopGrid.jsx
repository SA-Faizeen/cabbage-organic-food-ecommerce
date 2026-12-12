import Image from "next/image";
import Container from "../Container";
import { ProductsGridItem } from "../ProductsGrid";
import placeholder from "@/images/place_holder.png";
import { BsCart } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { FiZoomIn } from "react-icons/fi";
import { IoIosStar } from "react-icons/io";

function ProductListItem({
  label,
  price,
  oldPrice,
  rating = 4,
  reviews = 14,
  description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus massa enim. Nullam id varius nunc id nunc.",
}) {
  const iconButtonClass =
    "flex size-7.5 cursor-pointer items-center justify-center rounded-full bg-white text-sm text-[#666E77] shadow-[0px_3px_16px_rgba(118,104,217,0.161)] transition-colors duration-300 hover:bg-brand hover:text-white";

  return (
    <div className="flex h-62.75 w-full gap-x-7.75 bg-white py-3.25 pl-3.75 shadow-[0px_3px_21px_rgba(55,55,213,0.071)]">
      <Image
        src={placeholder}
        alt=""
        width={216}
        height={225}
        className="shrink-0"
      />

      <div className="flex flex-col pt-7.5">
        <h3 className="font-heading text-[22px] leading-tight font-bold text-ink">
          {label}
        </h3>

        <div className="mt-3.25 flex h-5 items-center text-[15px] leading-5">
          <span className="text-[#12195D]">{price}</span>
          {oldPrice && (
            <span className="ml-1.25 text-[#FE1717] line-through">
              {oldPrice}
            </span>
          )}
          <span
            className="ml-2.75 flex gap-[4.7px]"
            role="img"
            aria-label={`${rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }, (_, i) => (
              <IoIosStar
                key={i}
                aria-hidden="true"
                className={`text-[10px] ${i < rating ? "text-star" : "text-star-gray"}`}
              />
            ))}
          </span>
          <span className="ml-1.25 text-xs text-[#292C58]">({reviews})</span>
        </div>

        <p className="mt-2 max-w-122.5 leading-[1.8] text-ash">{description}</p>

        <div className="mt-2.75 flex gap-x-4.75">
          <button
            type="button"
            aria-label="Add to cart"
            className={iconButtonClass}
          >
            <BsCart />
          </button>
          <button
            type="button"
            aria-label="Add to wishlist"
            className={iconButtonClass}
          >
            <FaRegHeart />
          </button>
          <button
            type="button"
            aria-label="Quick view"
            className={iconButtonClass}
          >
            <FiZoomIn />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ShopGrid({ view }) {
  const products = [
    {
      label: "Juicy Orange Pack",
      price: "$19.00",
    },
    {
      label: "syzygium malacce",
      price: "$19.00",
    },
    {
      label: "Dried Fruit Mix",
      price: "$19.00",
    },
    {
      label: "Brown Apples",
      price: "$19.00",
    },
    {
      label: "Dried Fruit Mix",
      price: "$19.00",
    },
    {
      label: "Yellow Banana",
      price: "$19.00",
    },
    {
      label: "Dragon Fruits",
      price: "$19.00",
    },
    {
      label: "Yellow papyaa",
      price: "$19.00",
    },
    {
      label: "Green Vegetables",
      price: "$19.00",
    },
    {
      label: "Kamranga Moric",
      price: "$19.00",
    },
    {
      label: "Dragon Fruits",
      price: "$19.00",
    },
    {
      label: "Fresh Orange",
      price: "$19.00",
    },
  ];

  const isGrid = view === "grid";
  return (
    <section className={`pb-16.5`}>
      <Container className={`${isGrid ? "grid grid-cols-4" : "flex flex-col"} gap-7.5`}>
        {products.map(({ label, price }, i) =>
          isGrid ? (
            <ProductsGridItem key={i} label={label} price={price} />
          ) : (
            <ProductListItem key={i} label={label} price={price} />
          ),
        )}
      </Container>
    </section>
  );
}
