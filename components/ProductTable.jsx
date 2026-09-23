import Link from "next/link";
import DeleteProductButton from "./DeleteProductButton";

export default function ProductTable({ products }) {
  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full border-collapse rounded-lg bg-white shadow">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="border-b p-4">Image</th>
            <th className="border-b p-4">Title</th>
            <th className="border-b p-4">Category</th>
            <th className="border-b p-4">Price</th>
            <th className="border-b p-4">Rating</th>
            <th className="border-b p-4">Stock</th>
            <th className="border-b p-4">Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product, index) => (
            <tr
              key={`${product.id}-${product.title}-${index}`}
              className="hover:bg-gray-50"
            >
              {/* Image */}
              <td className="border-b p-4">
                <Link href={`/products/${product.id}`}>
                  <img
                    src={
                      product.thumbnail ||
                      "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg"
                    }
                    alt={product.title}
                    className="h-14 w-14 rounded object-cover"
                  />
                </Link>
              </td>

              {/* Title */}
              <td className="border-b p-4 font-medium text-gray-900">
                <Link
                  href={`/products/${product.id}`}
                  className="hover:underline"
                >
                  {product.title}
                </Link>
              </td>

              {/* Category */}
              <td className="border-b p-4 text-gray-700">
                {product.category}
              </td>

              {/* Price */}
              <td className="border-b p-4 text-gray-900">
                ${product.price}
              </td>

              {/* Rating */}
              <td className="border-b p-4 text-gray-900">
                {product.rating ?? "N/A"}
              </td>

              {/* Stock */}
              <td className="border-b p-4 text-gray-900">
                {product.stock}
              </td>

              {/* Actions */}
              <td className="border-b p-4">
                <div className="flex gap-2">
                  <Link
                    href={`/products/${product.id}/edit`}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Edit
                  </Link>

                  <DeleteProductButton productId={product.id} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}