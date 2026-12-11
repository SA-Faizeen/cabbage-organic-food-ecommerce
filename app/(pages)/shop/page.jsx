import PageBanner from "@/components/PageBanner";
import ShopGrid from "@/components/shop/ShopGrid";
import ShopPagination from "@/components/shop/ShopPagination";
import ShopUpperContent from "@/components/shop/ShopUpperContent";
import React from "react";

export default function Shop() {
  return (
    <main>
      <PageBanner page="Shop" />
      <ShopUpperContent />
      <ShopGrid />
      <ShopPagination />
    </main>
  );
}
