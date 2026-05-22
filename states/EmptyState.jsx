function EmptyState({
  hasFilters = false,
  clearFilters,
}) {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center p-6">
      <h1 className="text-3xl font-bold mb-4">
        No Orders Found
      </h1>

      {hasFilters ? (
        <>
          <p className="text-gray-600 mb-6">
            No orders match the active filters.
          </p>

          <button
            onClick={clearFilters}
            className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 transition"
          >
            Clear Filters
          </button>
        </>
      ) : (
        <>
          <p className="text-gray-600 mb-2">
            There are currently no orders in the
            system.
          </p>

          <p className="text-gray-500">
            Orders will appear here once customers
            place them.
          </p>
        </>
      )}
    </div>
  );
}

export default EmptyState;