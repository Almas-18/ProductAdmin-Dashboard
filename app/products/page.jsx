"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import ErrorMessage from "../../components/ErrorMessage";
import AuthGuard from "../../components/AuthGuard";
import SearchBar from "../../components/SearchBar";
import ProductTable from "../../components/ProductTable";
import ProductCard from "../../components/ProductCard";
import Pagination from "../../components/Pagination";
import MobileFilter from "../../components/MobileFilter";

import {
  getProducts,
  searchProducts,
  getCategories,
  getProductsByCategory,
} from "../../lib/productApi";

function ProductsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // --------------------------------------------------
  // State
  // --------------------------------------------------

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || ""
  );

  const [sortBy, setSortBy] = useState(
    searchParams.get("sortBy") || ""
  );

  const [sortOrder, setSortOrder] = useState(
    searchParams.get("sortOrder") || "asc"
  );

  const [stock, setStock] = useState(
    searchParams.get("stock") || ""
  );

  // --------------------------------------------------
  // Page and limit
  // --------------------------------------------------

  const parsedPage = Number(searchParams.get("page"));
  const parsedLimit = Number(searchParams.get("limit"));

  const initialPage =
    Number.isInteger(parsedPage) && parsedPage > 0
      ? parsedPage
      : 1;

  const initialLimit =
    [10, 20, 50].includes(parsedLimit)
      ? parsedLimit
      : 10;

  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const [total, setTotal] = useState(0);

  // --------------------------------------------------
  // Keep page valid
  // --------------------------------------------------

  useEffect(() => {
    const totalPages = Math.max(
      1,
      Math.ceil(total / limit)
    );

    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, limit, total]);

  // --------------------------------------------------
  // Load categories
  // --------------------------------------------------

  useEffect(() => {
    let cancelled = false;

    const loadCategories = async () => {
      try {
        setCategoryLoading(true);

        const data = await getCategories();

        if (!cancelled) {
          setCategories(data || []);
        }
      } catch (error) {
        if (!cancelled) {
          console.error(
            "Category Error:",
            error
          );
        }
      } finally {
        if (!cancelled) {
          setCategoryLoading(false);
        }
      }
    };

    loadCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  // --------------------------------------------------
  // Update URL
  // --------------------------------------------------

  useEffect(() => {
    const params = new URLSearchParams();

    params.set("page", String(page));
    params.set("limit", String(limit));

    if (search.trim()) {
      params.set("search", search.trim());
    }

    if (category) {
      params.set("category", category);
    }

    if (sortBy) {
      params.set("sortBy", sortBy);
      params.set("sortOrder", sortOrder);
    }

    if (stock) {
      params.set("stock", stock);
    }

    router.replace(
      `/products?${params.toString()}`
    );
  }, [
    page,
    limit,
    search,
    category,
    sortBy,
    sortOrder,
    stock,
    router,
  ]);

  // --------------------------------------------------
  // Sort products
  // --------------------------------------------------

  const sortProducts = (productList) => {
    if (!sortBy) {
      return productList;
    }

    return [...productList].sort((a, b) => {
      let first = a[sortBy];
      let second = b[sortBy];

      if (sortBy === "title") {
        first = String(
          first || ""
        ).toLowerCase();

        second = String(
          second || ""
        ).toLowerCase();
      }

      if (first < second) {
        return sortOrder === "asc"
          ? -1
          : 1;
      }

      if (first > second) {
        return sortOrder === "asc"
          ? 1
          : -1;
      }

      return 0;
    });
  };

  // --------------------------------------------------
  // Filter products
  // --------------------------------------------------

  const filterProducts = (productList) => {
    let filtered = [...productList];

    // Search
    if (search.trim()) {
      const query =
        search.trim().toLowerCase();

      filtered = filtered.filter(
        (product) =>
          product.title
            ?.toLowerCase()
            .includes(query)
      );
    }

    // Category
    if (category) {
      filtered = filtered.filter(
        (product) =>
          product.category === category
      );
    }

    // Stock
    if (stock === "in-stock") {
      filtered = filtered.filter(
        (product) => product.stock > 0
      );
    }

    if (stock === "out-of-stock") {
      filtered = filtered.filter(
        (product) => product.stock <= 0
      );
    }

    return filtered;
  };

  // --------------------------------------------------
  // Fetch products
  // --------------------------------------------------

  useEffect(() => {
    let cancelled = false;

    const controller =
      new AbortController();

    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        let apiProducts = [];

        /*
          DummyJSON does not directly combine
          search and category endpoints.

          Search:
          /products/search

          Category:
          /products/category/:category

          Normal:
          /products

          We load the matching dataset,
          then apply our own filtering,
          sorting and pagination.
        */

        // ------------------------------------------------
        // Search
        // ------------------------------------------------

        if (search.trim()) {
          const data =
            await searchProducts(
              search.trim(),
              0,
              0,
              controller.signal
            );

          if (cancelled) {
            return;
          }

          apiProducts =
            data.products || [];
        }

        // ------------------------------------------------
        // Category
        // ------------------------------------------------

        else if (category) {
          const data =
            await getProductsByCategory(
              category,
              0,
              0
            );

          if (cancelled) {
            return;
          }

          apiProducts =
            data.products || [];
        }

        // ------------------------------------------------
        // All products
        // ------------------------------------------------

        else {
          const data =
            await getProducts(0, 0);

          if (cancelled) {
            return;
          }

          apiProducts =
            data.products || [];
        }

        // ------------------------------------------------
        // Local products
        // ------------------------------------------------

        const storedProducts =
          JSON.parse(
            localStorage.getItem(
              "createdProducts"
            ) || "[]"
          );

        /*
          LocalStorage contains:
          - newly created products
          - edited products

          DummyJSON mutations are simulated,
          therefore local products take priority.
        */

        const localIds =
          new Set(
            storedProducts.map(
              (product) =>
                String(product.id)
            )
          );

        // Remove API duplicates
        const apiProductsWithoutDuplicates =
          apiProducts.filter(
            (product) =>
              !localIds.has(
                String(product.id)
              )
          );

        // Local products first
        let mergedProducts = [
          ...storedProducts,
          ...apiProductsWithoutDuplicates,
        ];

        // ------------------------------------------------
        // Apply filters
        // ------------------------------------------------

        mergedProducts =
          filterProducts(
            mergedProducts
          );

        // ------------------------------------------------
        // Apply sorting
        // ------------------------------------------------

        mergedProducts =
          sortProducts(
            mergedProducts
          );

        // ------------------------------------------------
        // Total
        // ------------------------------------------------

        const filteredTotal =
          mergedProducts.length;

        setTotal(filteredTotal);

        // ------------------------------------------------
        // Pagination
        // ------------------------------------------------

        const safeLimit =
          [10, 20, 50].includes(limit)
            ? limit
            : 10;

        const safeTotalPages =
          Math.max(
            1,
            Math.ceil(
              filteredTotal /
                safeLimit
            )
          );

        const safeCurrentPage =
          Math.min(
            Math.max(page, 1),
            safeTotalPages
          );

        const skip =
          (safeCurrentPage - 1) *
          safeLimit;

        const paginatedProducts =
          mergedProducts.slice(
            skip,
            skip + safeLimit
          );

        if (!cancelled) {
          setProducts(
            paginatedProducts
          );

          // Correct invalid page
          if (
            page !==
            safeCurrentPage
          ) {
            setPage(
              safeCurrentPage
            );
          }
        }
      } catch (error) {
        // Ignore cancelled requests
        if (
          error.name ===
            "CanceledError" ||
          error.code ===
            "ERR_CANCELED"
        ) {
          return;
        }

        console.error(
          "Product Error:",
          error
        );

        if (!cancelled) {
          setError(
            error.response?.data
              ?.message ||
              "Failed to load products."
          );

          setProducts([]);
          setTotal(0);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    // ------------------------------------------------
    // Debounce
    // ------------------------------------------------

    const timer = setTimeout(
      () => {
        loadProducts();
      },
      400
    );

    return () => {
      cancelled = true;

      controller.abort();

      clearTimeout(timer);
    };
  }, [
    page,
    limit,
    search,
    category,
    sortBy,
    sortOrder,
    stock,
  ]);

  // --------------------------------------------------
  // Search
  // --------------------------------------------------

  const handleSearchChange = (
    value
  ) => {
    setSearch(value);
    setPage(1);
  };

  // --------------------------------------------------
  // Category
  // --------------------------------------------------

  const handleCategoryChange = (
    value
  ) => {
    setCategory(value);
    setPage(1);
  };

  // --------------------------------------------------
  // Sort
  // --------------------------------------------------

  const handleSortChange = (
    value
  ) => {
    if (!value) {
      setSortBy("");
      setSortOrder("asc");
      setPage(1);
      return;
    }

    const [field, order] =
      value.split("-");

    setSortBy(field);
    setSortOrder(order);
    setPage(1);
  };

  // --------------------------------------------------
  // Stock
  // --------------------------------------------------

  const handleStockChange = (
    value
  ) => {
    setStock(value);
    setPage(1);
  };

  // --------------------------------------------------
  // Page size
  // --------------------------------------------------

  const handleLimitChange = (
    value
  ) => {
    const newLimit =
      Number(value);

    if (
      ![10, 20, 50].includes(
        newLimit
      )
    ) {
      return;
    }

    setLimit(newLimit);
    setPage(1);
  };

  // --------------------------------------------------
  // Pagination calculations
  // --------------------------------------------------

  const safeLimit =
    [10, 20, 50].includes(limit)
      ? limit
      : 10;

  const totalPages = Math.max(
    1,
    Math.ceil(
      total / safeLimit
    )
  );

  const safePage = Math.min(
    Math.max(page, 1),
    totalPages
  );

  const start =
    total === 0
      ? 0
      : (safePage - 1) *
          safeLimit +
        1;

  const end =
    total === 0
      ? 0
      : Math.min(
          safePage * safeLimit,
          total
        );

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Product Dashboard
            </h1>

            <p className="mt-1 text-gray-500">
              Manage your products
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={() =>
                router.push(
                  "/products/new"
                )
              }
              className="rounded-xl bg-black px-5 py-3 font-medium text-white hover:bg-gray-800"
            >
              + Add Product
            </button>

            <button
              type="button"
              onClick={() => {
                localStorage.removeItem(
                  "token"
                );

                router.replace(
                  "/login"
                );
              }}
              className="rounded-xl border border-gray-300 bg-white px-5 py-3 font-medium text-gray-700 hover:bg-gray-50"
            >
              Logout
            </button>

          </div>
        </div>


        {/* ==========================================
    MOBILE SEARCH + FILTER
========================================== */}

<div className="mb-6 md:hidden">
  <MobileFilter
    value={search}
    onChange={handleSearchChange}
    categories={categories}
    category={category}
    onCategoryChange={handleCategoryChange}
    sortBy={sortBy}
    sortOrder={sortOrder}
    onSortChange={handleSortChange}
    stock={stock}
    onStockChange={handleStockChange}
  />
</div>


        {/* ==========================================
            DESKTOP FILTERS
        ========================================== */}

        <div className="mb-6 hidden rounded-xl bg-white p-4 shadow md:block md:p-6">

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">

            {/* Search */}

            <div className="lg:col-span-2">

              <SearchBar
                value={search}
                onChange={
                  handleSearchChange
                }
              />

            </div>


            {/* Category */}

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <select
                value={category}
                onChange={(e) =>
                  handleCategoryChange(
                    e.target.value
                  )
                }
                disabled={
                  categoryLoading
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-black"
              >

                <option value="">
                  All Categories
                </option>

                {categories.map(
                  (item) => {

                    const categoryValue =
                      typeof item ===
                      "string"
                        ? item
                        : item.slug;

                    const categoryName =
                      typeof item ===
                      "string"
                        ? item
                        : item.name;

                    return (
                      <option
                        key={
                          categoryValue
                        }
                        value={
                          categoryValue
                        }
                      >
                        {categoryName}
                      </option>
                    );
                  }
                )}

              </select>

            </div>


            {/* Sort */}

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Sort
              </label>

              <select
                value={
                  sortBy
                    ? `${sortBy}-${sortOrder}`
                    : ""
                }
                onChange={(e) =>
                  handleSortChange(
                    e.target.value
                  )
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-black"
              >

                <option value="">
                  Default
                </option>

                <option value="price-asc">
                  Price: Low to High
                </option>

                <option value="price-desc">
                  Price: High to Low
                </option>

                <option value="rating-desc">
                  Rating: High to Low
                </option>

                <option value="rating-asc">
                  Rating: Low to High
                </option>

                <option value="title-asc">
                  Title: A to Z
                </option>

                <option value="title-desc">
                  Title: Z to A
                </option>

              </select>

            </div>

          </div>


          {/* Stock */}

          <div className="mt-4">

            <label className="mb-2 block text-sm font-medium text-gray-700">
              Stock
            </label>

            <select
              value={stock}
              onChange={(e) =>
                handleStockChange(
                  e.target.value
                )
              }
              className="w-full max-w-xs rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-black"
            >

              <option value="">
                All Stock
              </option>

              <option value="in-stock">
                In Stock
              </option>

              <option value="out-of-stock">
                Out of Stock
              </option>

            </select>

          </div>

        </div>


        {/* ==========================================
    ERROR
========================================== */}

{error && (
  <div className="mb-6">
    <ErrorMessage
      message={error}
      onRetry={() => window.location.reload()}
    />
  </div>
)}

        {/* ==========================================
            LOADING
        ========================================== */}

        {loading && (
          <div className="rounded-xl bg-white p-10 text-center shadow">

            <p className="text-gray-600">
              Loading products...
            </p>

          </div>
        )}


        {/* ==========================================
            EMPTY
        ========================================== */}

        {!loading &&
          !error &&
          products.length === 0 && (
            <div className="rounded-xl bg-white p-10 text-center shadow">

              <h2 className="text-xl font-semibold text-gray-900">
                No products found
              </h2>

              <p className="mt-2 text-gray-500">
                Try changing your search
                or filters.
              </p>

            </div>
          )}


        {/* ==========================================
            PRODUCTS
        ========================================== */}

        {!loading &&
          !error &&
          products.length > 0 && (
            <>

              {/* Desktop Table */}

              <ProductTable
                products={products}
              />


              {/* Mobile Cards */}

              <div className="space-y-4 md:hidden">

                {products.map(
                  (product, index) => (
                    <ProductCard
                      key={`${product.id}-${product.title}-${index}`}
                      product={product}
                    />
                  )
                )}

              </div>


              {/* Pagination */}

              <Pagination
                page={safePage}
                limit={safeLimit}
                total={total}
                onPageChange={setPage}
                onLimitChange={
                  handleLimitChange
                }
              />

            </>
          )}

      </div>
    </main>
  );
}


export default function ProductsPage() {
  return (
    <AuthGuard>
      <ProductsPageContent />
    </AuthGuard>
  );
}