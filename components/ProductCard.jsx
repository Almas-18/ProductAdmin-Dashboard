"use client";

import Link from "next/link";
import DeleteProductButton from "./DeleteProductButton";

export default function ProductCard({ product }) {
  const isOutOfStock = Number(product.stock) <= 0;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">
      <div className="flex gap-3">
        {/* Product Image */}
        <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain p-2"
          />
        </div>

        {/* Product Details */}
        <div className="min-w-0 flex-1">
          {/* Title */}
          <h2 className="line-clamp-2 text-sm font-semibold leading-5 text-gray-900">
            {product.title}
          </h2>

          {/* Category */}
          <span className="mt-1 inline-block rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-medium capitalize text-blue-600">
            {product.category}
          </span>

          {/* Rating + Stock */}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-yellow-50 px-1.5 py-1 text-[10px] font-medium text-yellow-700">
              ⭐ {product.rating}
            </span>

            <span
              className={`rounded-md px-1.5 py-1 text-[10px] font-medium ${
                isOutOfStock
                  ? "bg-red-50 text-red-600"
                  : "bg-green-50 text-green-600"
              }`}
            >
              {isOutOfStock ? "Out of Stock" : "In Stock"}
            </span>
          </div>

          {/* Price */}
          <p className="mt-2 text-base font-bold text-gray-900">
            ${product.price}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-3 flex justify-end gap-2 border-t border-gray-100 pt-3">
        <Link
          href={`/products/${product.id}/edit`}
          className="rounded-md bg-blue-50 px-3 py-1.5 text-[11px] font-semibold text-blue-600 transition hover:bg-blue-100"
        >
          Edit
        </Link>

        <DeleteProductButton productId={product.id} />
      </div>
    </div>
  );
}