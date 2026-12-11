import React from "react";
import { IoIosStar } from "react-icons/io";

export default function StarsRow() {
  return (
    <div className={`flex items-center gap-x-0.75`}>
      <IoIosStar className={`text-star`} />
      <IoIosStar className={`text-star`} />
      <IoIosStar className={`text-star-gray`} />
      <IoIosStar className={`text-star-gray`} />
      <IoIosStar className={`text-star-gray`} />
      <span className={`ml-0.5 text-[#9597AA]`}>(24)</span>
    </div>
  );
}
