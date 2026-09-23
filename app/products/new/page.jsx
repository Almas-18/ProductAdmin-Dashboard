"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import AuthGuard from "../../../components/AuthGuard";
import api from "../../../lib/axios";

function AddProductContent() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent multiple Save clicks
    if (saving) return;

    if (!validate()) {
      return;
    }

    setSaving(true);
    setSuccess("");
    setErrors({});

    try {
      const response = await api.post("/products/add", {
        title: form.title.trim(),
        category: form.category.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        description: form.description.trim(),
      });

      const createdProduct = response.data;

      // Store the newly created product locally
      const existingProducts = JSON.parse(
        localStorage.getItem("createdProducts") || "[]"
      );

      const productForDashboard = {
        ...createdProduct,

        // DummyJSON may not return a thumbnail
        thumbnail:
          createdProduct.thumbnail ||
          "https://dummyjson.com/image/200x200",
      };

      localStorage.setItem(
        "createdProducts",
        JSON.stringify([
          productForDashboard,
          ...existingProducts,
        ])
      );

      setSuccess(
        "Product added successfully. It will now appear in the dashboard."
      );

      setForm({
        title: "",
        category: "",
        price: "",
        stock: "",
        description: "",
      });

      // Go back to dashboard
      setTimeout(() => {
        router.push("/products");
      }, 800);
    } catch (error) {
      console.error("Add Product Error:", error);

      setErrors({
        submit:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-3xl">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => router.push("/products")}
          className="mb-6 rounded-lg border bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
        >
          ← Back to Products
        </button>

        <div className="rounded-xl bg-white p-6 shadow-md md:p-8">

          <h1 className="text-2xl font-bold text-gray-900">
            Add Product
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Enter the product information below.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >

            {/* Product Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Title
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter product title"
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
                placeholder="Enter category"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-black"
              />

              {errors.category && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.category}
                </p>
              )}
            </div>

            {/* Price and Stock */}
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
                  placeholder="Enter price"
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
                  placeholder="Enter stock"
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
                placeholder="Enter product description"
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
            {errors.submit && (
              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {errors.submit}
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
                  : "Save Product"}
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

export default function AddProductPage() {
  return (
    <AuthGuard>
      <AddProductContent />
    </AuthGuard>
  );
}