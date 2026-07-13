import React from "react";
import ProductCard from "../common/ProductCard";

export default function Home() {
  const productdata = {
    name: "Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport",
    price: 399,
    rating: 4.8,
    image:
      "https://cdn2.blanxer.com/category_image/682feff88c633f25b4c7ce32/683095a28c633f25b4cca3a7.webp",
  };

  return (
    <div className="mt-20 px-10">
      <ProductCard data={productdata} />
    </div>
  );
}