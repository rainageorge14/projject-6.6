function LoadingState() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Orders Dashboard
      </h1>

      {/* Summary Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="border rounded-lg p-4 shadow animate-pulse"
          >
            <div className="h-4 bg-gray-300 rounded w-1/2 mb-4"></div>

            <div className="h-8 bg-gray-300 rounded w-1/3"></div>
          </div>
        ))}
      </div>

      {/* Table Skeleton */}
      <div className="border rounded-lg overflow-hidden">
        <div className="grid grid-cols-6 bg-gray-100 p-4 font-semibold">
          <p>Order ID</p>
          <p>Customer</p>
          <p>Date</p>
          <p>Amount</p>
          <p>Status</p>
          <p>Priority</p>
        </div>

        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="grid grid-cols-6 p-4 border-t animate-pulse"
          >
            <div className="h-4 bg-gray-300 rounded w-20"></div>
            <div className="h-4 bg-gray-300 rounded w-24"></div>
            <div className="h-4 bg-gray-300 rounded w-24"></div>
            <div className="h-4 bg-gray-300 rounded w-20"></div>
            <div className="h-4 bg-gray-300 rounded w-20"></div>
            <div className="h-4 bg-gray-300 rounded w-16"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoadingState;