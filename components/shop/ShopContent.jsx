"use client";

import { useState } from "react";
import ShopUpperContent from "./ShopUpperContent";
import ShopGrid from "./ShopGrid";

export default function ShopContent() {
  const [view, setView] = useState("grid");
  return (
    <>
      <ShopUpperContent view={view} onViewChange={setView} />
      <ShopGrid view={view} />
    </>
  );
}