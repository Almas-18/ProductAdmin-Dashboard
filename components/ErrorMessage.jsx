"use client";

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="rounded-xl bg-white p-8 text-center shadow">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-xl">
        ⚠️
      </div>

      <h2 className="text-lg font-semibold text-gray-900">
        Something went wrong
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        {message || "Failed to load products."}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-5 rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
      >
        Retry
      </button>
    </div>
  );
}