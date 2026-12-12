import PageBanner from "@/components/PageBanner";
import ShopContent from "@/components/shop/ShopContent";
import ShopPagination from "@/components/shop/ShopPagination";
import React from "react";

export default function Shop() {
  return (
    <main>
      <PageBanner page="Shop" />
      <ShopContent />
      <ShopPagination />
    </main>
  );
}
