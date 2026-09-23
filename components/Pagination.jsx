export default function Pagination({
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
}) {
  const safeTotal = Number.isFinite(Number(total))
    ? Number(total)
    : 0;

  const safeLimit = [10, 20, 50].includes(Number(limit))
    ? Number(limit)
    : 10;

  const safePage =
    Number.isInteger(Number(page)) && Number(page) > 0
      ? Number(page)
      : 1;

  const totalPages = Math.max(
    1,
    Math.ceil(safeTotal / safeLimit)
  );

  const currentPage = Math.min(
    safePage,
    totalPages
  );

  const start =
    safeTotal === 0
      ? 0
      : (currentPage - 1) * safeLimit + 1;

  const end =
    safeTotal === 0
      ? 0
      : Math.min(
          currentPage * safeLimit,
          safeTotal
        );

  return (
    <div className="mt-6 flex flex-col gap-4 rounded-lg bg-white p-4 shadow md:flex-row md:items-center md:justify-between">

      <p className="text-sm text-gray-600">
        Showing {start}–{end} of {safeTotal}
      </p>

      <div className="flex flex-wrap items-center gap-2">

        {/* Previous */}

        <button
          type="button"
          onClick={() =>
            onPageChange(currentPage - 1)
          }
          disabled={currentPage === 1}
          className="rounded border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        {/* Page Numbers */}

        {Array.from(
          { length: totalPages },
          (_, index) => {
            const pageNumber = index + 1;

            return (
              <button
                type="button"
                key={pageNumber}
                onClick={() =>
                  onPageChange(pageNumber)
                }
                className={`rounded border px-3 py-2 text-sm ${
                  pageNumber === currentPage
                    ? "bg-black text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                {pageNumber}
              </button>
            );
          }
        )}

        {/* Next */}

        <button
          type="button"
          onClick={() =>
            onPageChange(currentPage + 1)
          }
          disabled={
            currentPage === totalPages
          }
          className="rounded border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>

        {/* Page Size */}

        <select
          value={safeLimit}
          onChange={(e) =>
            onLimitChange(
              Number(e.target.value)
            )
          }
          className="rounded border px-3 py-2 text-sm"
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>

      </div>
    </div>
  );
}