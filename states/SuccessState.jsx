function SuccessState({ orders }) {
  const totalOrders = orders.length;

  const totalValue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  const pendingCount = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const processingCount = orders.filter(
    (order) => order.status === "Processing"
  ).length;

  const shippedCount = orders.filter(
    (order) => order.status === "Shipped"
  ).length;

  const deliveredCount = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Orders Dashboard
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="border rounded-lg p-4 shadow">
          <h2 className="text-gray-500">
            Total Orders
          </h2>

          <p className="text-2xl font-bold">
            {totalOrders}
          </p>
        </div>

        <div className="border rounded-lg p-4 shadow">
          <h2 className="text-gray-500">
            Total Value
          </h2>

          <p className="text-2xl font-bold">
            ${totalValue}
          </p>
        </div>

        <div className="border rounded-lg p-4 shadow">
          <h2 className="text-gray-500">
            Status Breakdown
          </h2>

          <div className="mt-2 space-y-1">
            <p>Pending: {pendingCount}</p>
            <p>Processing: {processingCount}</p>
            <p>Shipped: {shippedCount}</p>
            <p>Delivered: {deliveredCount}</p>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto border rounded-lg">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">
                Order ID
              </th>

              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-left">
                Date
              </th>

              <th className="p-4 text-left">
                Amount
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Priority
              </th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-4">
                  {order.id}
                </td>

                <td className="p-4">
                  {order.customerName}
                </td>

                <td className="p-4">
                  {order.orderDate}
                </td>

                <td className="p-4">
                  ${order.totalAmount}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      order.status === "Pending"
                        ? "bg-yellow-200"
                        : order.status ===
                          "Processing"
                        ? "bg-blue-200"
                        : order.status ===
                          "Shipped"
                        ? "bg-purple-200"
                        : "bg-green-200"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>

                <td className="p-4">
                  {order.priority ? (
                    <span className="bg-red-200 text-red-800 px-3 py-1 rounded-full text-sm">
                      High
                    </span>
                  ) : (
                    <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">
                      Normal
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SuccessState;