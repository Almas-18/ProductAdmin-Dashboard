"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "../lib/axios";

export default function DeleteProductButton({ productId }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (deleting) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    setDeleting(true);

    try {
      const storedProducts = JSON.parse(
        localStorage.getItem("createdProducts") || "[]"
      );

      const updatedProducts = storedProducts.filter(
        (product) => String(product.id) !== String(productId)
      );

      const isLocalProduct =
        updatedProducts.length !== storedProducts.length;

      if (isLocalProduct) {
        localStorage.setItem(
          "createdProducts",
          JSON.stringify(updatedProducts)
        );
      } else {
        await api.delete(`/products/${productId}`);
      }

      alert("Product deleted successfully.");

      router.push("/products");
    } catch (error) {
      console.error(error);

      alert("Failed to delete product.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={deleting}
      className="rounded-md bg-red-50 px-2.5 py-1.5 text-[11px] font-semibold text-red-600 hover:bg-red-100"    >
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}