"use client";
import React from "react";

export default function SneakerCard({ sneaker }) {
  return (
    <div className="w-64 sm:w-72 md:w-80 bg-card p-4 rounded-xl shadow-md flex-shrink-0">
     <img
  src={sneaker.primaryImage || "/placeholder.svg"}
  alt={`${sneaker.brand} ${sneaker.model}`}
  className="w-full h-48 object-cover rounded-xl"
/>
      <h3 className="mt-2 font-semibold text-lg">
        {sneaker.brand} {sneaker.model}
      </h3>
      <p className="text-gray-400 text-sm">
        Size {sneaker.size} • {sneaker.condition}
      </p>
      <p className="mt-1 text-lg font-bold text-primary">
        ₹{sneaker.retailPrice?.toFixed(2)}
      </p>
    </div>
  );
}
