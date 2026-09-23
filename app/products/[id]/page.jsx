"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import AuthGuard from "../../../components/AuthGuard";
import api from "../../../lib/axios";

function ProductDetailsContent() {
  const params = useParams();
  const id = params.id;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;

      setLoading(true);
      setError("");

      try {
        // Get the original product from DummyJSON
        const response = await api.get(`/products/${id}`);
        const apiProduct = response.data;

        // Check if this product has a locally edited/created version
        const localProducts = JSON.parse(
          localStorage.getItem("createdProducts") || "[]"
        );

        const localProduct = localProducts.find(
          (item) => String(item.id) === String(id)
        );

        if (localProduct) {
          // Merge local changes with original API product.
          // This keeps reviews/images/other API fields
          // even if local product doesn't contain them.
          setProduct({
            ...apiProduct,
            ...localProduct,

            // Always preserve original reviews
            reviews:
              localProduct.reviews?.length > 0
                ? localProduct.reviews
                : apiProduct.reviews || [],
          });
        } else {
          setProduct(apiProduct);
        }
      } catch (err) {
        console.error("Failed to fetch product:", err);

        setProduct(null);
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Loading
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
        <p className="text-gray-600">
          Loading product...
        </p>
      </main>
    );
  }

  // Not found
  if (error || !product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
        <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow">
          <h1 className="text-2xl font-bold text-gray-900">
            Product Not Found
          </h1>

          <p className="mt-2 text-gray-500">
            The product you are looking for does not exist.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-block rounded-lg bg-black px-5 py-3 text-white"
          >
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">

        {/* Header Buttons */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/products"
            className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50"
          >
            ← Back to Products
          </Link>

          <Link
            href={`/products/${product.id}/edit`}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Edit Product
          </Link>
        </div>

        {/* Product Details */}
        <div className="rounded-xl bg-white p-6 shadow">

          <div className="grid gap-8 md:grid-cols-2">

            {/* Product Image */}
            <div>
              <img
                src={
                  product.thumbnail ||
                  product.images?.[0] ||
                  "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg"
                }
                alt={product.title}
                className="h-80 w-full rounded-xl bg-gray-50 object-contain p-4"
              />
            </div>

            {/* Product Information */}
            <div>
              <p className="text-sm font-medium uppercase text-gray-500">
                {product.category}
              </p>

              <h1 className="mt-2 text-3xl font-bold text-gray-900">
                {product.title}
              </h1>

              <p className="mt-4 text-gray-600">
                {product.description}
              </p>

              {/* Product Information Cards */}
              <div className="mt-6 grid grid-cols-2 gap-4">

                {/* Price */}
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">
                    Price
                  </p>

                  <p className="mt-1 text-xl font-bold text-gray-900">
                    ${product.price}
                  </p>
                </div>

                {/* Rating */}
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">
                    Rating
                  </p>

                  <p className="mt-1 text-xl font-bold text-gray-900">
                    ⭐ {product.rating ?? "N/A"}
                  </p>
                </div>

                {/* Stock */}
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">
                    Stock
                  </p>

                  <p className="mt-1 text-xl font-bold text-gray-900">
                    {product.stock ?? "N/A"}
                  </p>
                </div>

                {/* Brand */}
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-sm text-gray-500">
                    Brand
                  </p>

                  <p className="mt-1 font-semibold text-gray-900">
                    {product.brand || "N/A"}
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-10 border-t pt-8">

            <h2 className="text-2xl font-bold text-gray-900">
              Reviews
            </h2>

            {product.reviews &&
            product.reviews.length > 0 ? (
              <div className="mt-5 space-y-4">

                {product.reviews.map((review, index) => (
                  <div
                    key={`${review.reviewerEmail || "review"}-${index}`}
                    className="rounded-lg bg-gray-50 p-4"
                  >

                    {/* Reviewer + Rating */}
                    <div className="flex flex-wrap items-center justify-between gap-2">

                      <p className="font-semibold text-gray-900">
                        {review.reviewerName || "Customer"}
                      </p>

                      <p className="font-medium text-gray-900">
                        ⭐ {review.rating}/5
                      </p>

                    </div>

                    {/* Comment */}
                    <p className="mt-2 text-gray-600">
                      {review.comment || "No comment available."}
                    </p>

                    {/* Date */}
                    {review.date && (
                      <p className="mt-2 text-xs text-gray-400">
                        {new Date(
                          review.date
                        ).toLocaleDateString()}
                      </p>
                    )}

                  </div>
                ))}

              </div>
            ) : (
              <div className="mt-5 rounded-lg bg-gray-50 p-5">
                <p className="text-gray-500">
                  No reviews available for this product.
                </p>
              </div>
            )}

          </div>

        </div>
      </div>
    </main>
  );
}

export default function ProductDetailsPage() {
  return (
    <AuthGuard>
      <ProductDetailsContent />
    </AuthGuard>
  );
}