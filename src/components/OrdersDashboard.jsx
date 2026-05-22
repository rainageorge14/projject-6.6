import { useEffect, useState } from "react";

import LoadingState from "./states/LoadingState";
import SuccessState from "./states/SuccessState";
import EmptyState from "./states/EmptyState";
import ErrorState from "./states/ErrorState";

function OrdersDashboard() {
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      setError(null);

      // Fake delay for testing loading state
      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      );

      const response = await fetch(
        "YOUR_API_URL"
      );

      if (!response.ok) {
        throw new Error("SERVER_ERROR");
      }

      const data = await response.json();

      setOrders(data);
    } catch (err) {
      if (err.message === "Failed to fetch") {
        setError("NETWORK_ERROR");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // Loading State
  if (loading) {
    return <LoadingState />;
  }

  // Error State
  if (error) {
    return (
      <ErrorState
        error={error}
        retry={fetchOrders}
      />
    );
  }

  // Empty State
  if (!orders || orders.length === 0) {
    return <EmptyState />;
  }

  // Success State
  return <SuccessState orders={orders} />;
}

export default OrdersDashboard;