"use client";

import { useState } from "react";

export default function MobileFilter({
  value,
  onChange,
  categories,
  category,
  onCategoryChange,
  sortBy,
  sortOrder,
  onSortChange,
  stock,
  onStockChange,
}) {
  const [open, setOpen] = useState(false);

  const sortValue = sortBy ? `${sortBy}-${sortOrder}` : "";

  return (
    <>
      {/* =========================
          MOBILE SEARCH + FILTER
      ========================== */}
      <div className="flex w-full gap-2">
        {/* Search Bar */}
        <div className="relative min-w-0 flex-1">
          {/* Search Icon */}
          <svg
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search products..."
            className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-sm text-gray-900 shadow-sm outline-none focus:border-black focus:ring-1 focus:ring-black"
          />
        </div>

        {/* Filter Icon */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-700 shadow-sm hover:bg-gray-50"
          aria-label="Open filters"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 6h16" />
            <path d="M7 12h10" />
            <path d="M10 18h4" />
          </svg>
        </button>
      </div>

      {/* =========================
          FILTER BOTTOM SHEET
      ========================== */}
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Dark Background */}
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/40"
          />

          {/* Bottom Sheet */}
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl">
            
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Filters
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Refine your products
                </p>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
                aria-label="Close filters"
              >
                ✕
              </button>
            </div>

            {/* =========================
                SORT BY
            ========================== */}
            <div className="mb-4">
              <label
                htmlFor="mobile-sort"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Sort By
              </label>

              <select
                id="mobile-sort"
                value={sortValue}
                onChange={(e) => onSortChange(e.target.value)}
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-900 outline-none focus:border-black"
              >
                <option value="">Default</option>

                <option value="price-asc">
                  Price: Low to High
                </option>

                <option value="price-desc">
                  Price: High to Low
                </option>

                <option value="rating-asc">
                  Rating: Low to High
                </option>

                <option value="rating-desc">
                  Rating: High to Low
                </option>

                <option value="title-asc">
                  Title: A to Z
                </option>

                <option value="title-desc">
                  Title: Z to A
                </option>
              </select>
            </div>

            {/* =========================
                CATEGORY
            ========================== */}
            <div className="mb-4">
              <label
                htmlFor="mobile-category"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Category
              </label>

              <select
                id="mobile-category"
                value={category}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-900 outline-none focus:border-black"
              >
                <option value="">All Categories</option>

                {categories.map((item) => {
                  const categoryValue =
                    typeof item === "string" ? item : item.slug;

                  const categoryName =
                    typeof item === "string" ? item : item.name;

                  return (
                    <option
                      key={categoryValue}
                      value={categoryValue}
                    >
                      {categoryName}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* =========================
                STOCK
            ========================== */}
            <div className="mb-6">
              <label
                htmlFor="mobile-stock"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Stock
              </label>

              <select
                id="mobile-stock"
                value={stock}
                onChange={(e) => onStockChange(e.target.value)}
                className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 px-3 text-sm text-gray-900 outline-none focus:border-black"
              >
                <option value="">All Stock</option>

                <option value="in-stock">
                  In Stock
                </option>

                <option value="out-of-stock">
                  Out of Stock
                </option>
              </select>
            </div>

            {/* =========================
                APPLY FILTERS
            ========================== */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-11 w-full rounded-xl bg-black text-sm font-semibold text-white hover:bg-gray-800"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </>
  );
}
