import React from "react";

export default function ProductCard({ data }) {
  return (
    <div className="w-full max-w-sm bg-white p-6 border border-gray-200 rounded-lg shadow-lg">
      <img
        className="rounded-lg mb-6 w-full h-64 object-cover"
        src={data.image}
        alt={data.name}
      />

      <div>
        {/* Rating */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, index) => (
              <span key={index} className="text-xl">
                ★
              </span>
            ))}
          </div>

          <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded">
            {data.rating} / 5
          </span>
        </div>

        {/* Product Name */}
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          {data.name}
        </h2>

        {/* Price & Button */}
        <div className="flex items-center justify-between">
          <span className="text-3xl font-bold text-green-600">
            ${data.price}
          </span>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}