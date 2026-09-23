"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import AuthGuard from "../../../../components/AuthGuard";
import api from "../../../../lib/axios";

function EditProductContent() {
  const params = useParams();
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // Load product
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");

        // First check locally stored products
        const storedProducts = JSON.parse(
          localStorage.getItem("createdProducts") || "[]"
        );

        const localProduct = storedProducts.find(
          (product) =>
            String(product.id) === String(params.id)
        );

        if (localProduct) {
          setForm({
            title: localProduct.title || "",
            category: localProduct.category || "",
            price: localProduct.price ?? "",
            stock: localProduct.stock ?? "",
            description: localProduct.description || "",
          });

          setLoading(false);
          return;
        }

        // Otherwise load from DummyJSON
        const response = await api.get(
          `/products/${params.id}`
        );

        const product = response.data;

        setForm({
          title: product.title || "",
          category: product.category || "",
          price: product.price ?? "",
          stock: product.stock ?? "",
          description: product.description || "",
        });
      } catch (error) {
        console.error("Load Product Error:", error);

        setError(
          error.response?.data?.message ||
            "Product not found."
        );
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      loadProduct();
    }
  }, [params.id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Product title is required";
    }

    if (!form.category.trim()) {
      newErrors.category = "Category is required";
    }

    if (form.price === "") {
      newErrors.price = "Price is required";
    } else if (Number(form.price) <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    if (form.stock === "") {
      newErrors.stock = "Stock is required";
    } else if (Number(form.stock) < 0) {
      newErrors.stock = "Stock cannot be negative";
    }

    if (!form.description.trim()) {
      newErrors.description =
        "Description is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Save product
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent multiple Save clicks
    if (saving) return;

    if (!validate()) {
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const storedProducts = JSON.parse(
        localStorage.getItem("createdProducts") || "[]"
      );

      const localIndex = storedProducts.findIndex(
        (product) =>
          String(product.id) === String(params.id)
      );

      const updatedFields = {
        title: form.title.trim(),
        category: form.category.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        description: form.description.trim(),
      };

      /*
        LOCAL PRODUCT
        Update directly in localStorage.
      */
      if (localIndex !== -1) {
        const updatedProduct = {
          ...storedProducts[localIndex],
          ...updatedFields,
        };

        storedProducts[localIndex] = updatedProduct;

        localStorage.setItem(
          "createdProducts",
          JSON.stringify(storedProducts)
        );
      } else {
        /*
          DUMMYJSON PRODUCT

          DummyJSON update is simulated and does not
          permanently change the API data.

          So we call the API and then store the updated
          product locally.
        */

        const response = await api.put(
          `/products/${params.id}`,
          updatedFields
        );

        const apiUpdatedProduct = response.data;

        /*
          Store the edited API product locally so that
          the dashboard can display the changed values.
        */
        const localUpdatedProduct = {
          ...apiUpdatedProduct,
          id: Number(params.id),
          ...updatedFields,
        };

        localStorage.setItem(
          "createdProducts",
          JSON.stringify([
            localUpdatedProduct,
            ...storedProducts.filter(
              (product) =>
                String(product.id) !==
                String(params.id)
            ),
          ])
        );
      }

      setSuccess(
        "Product updated successfully."
      );

      // Return to dashboard
      setTimeout(() => {
        router.push("/products");
      }, 800);
    } catch (error) {
      console.error(
        "Update Product Error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-gray-600">
          Loading product...
        </p>
      </main>
    );
  }

  // Product not found
  if (error && !form.title) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
        <div className="rounded-xl bg-white p-8 text-center shadow-md">
          <h1 className="text-2xl font-bold text-red-600">
            Product Not Found
          </h1>

          <p className="mt-2 text-gray-600">
            {error}
          </p>

          <button
            type="button"
            onClick={() =>
              router.push("/products")
            }
            className="mt-6 rounded-lg bg-black px-5 py-3 text-white"
          >
            Back to Products
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-3xl">

        {/* Back */}
        <button
          type="button"
          onClick={() =>
            router.push("/products")
          }
          className="mb-6 rounded-lg border bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          ← Back to Products
        </button>

        <div className="rounded-xl bg-white p-6 shadow-md md:p-8">

          <h1 className="text-2xl font-bold text-gray-900">
            Edit Product
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Update the product information below.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >

            {/* Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Title
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
              />

              {errors.title && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.title}
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
              />

              {errors.category && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.category}
                </p>
              )}
            </div>

            {/* Price + Stock */}
            <div className="grid gap-5 md:grid-cols-2">

              {/* Price */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
                />

                {errors.price && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.price}
                  </p>
                )}
              </div>

              {/* Stock */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Stock
                </label>

                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  min="0"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
                />

                {errors.stock && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.stock}
                  </p>
                )}
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
              />

              {errors.description && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.description}
                </p>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {success}
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">

              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-black px-6 py-3 font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() =>
                  router.push("/products")
                }
                className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default function EditProductPage() {
  return (
    <AuthGuard>
      <EditProductContent />
    </AuthGuard>
  );
}