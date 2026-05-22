function ErrorState({ error, retry }) {
  let message = "";
  let suggestion = "";

  switch (error) {
    case "NETWORK_ERROR":
      message =
        "Unable to connect to the orders service.";
      suggestion =
        "Please check your internet connection.";
      break;

    case "SERVER_ERROR":
      message =
        "Orders service is temporarily unavailable.";
      suggestion =
        "Please try again after some time.";
      break;

    case "SESSION_EXPIRED":
      message =
        "Your session has expired.";
      suggestion =
        "Please login again to continue.";
      break;

    case "PERMISSION_DENIED":
      message =
        "You do not have permission to view orders.";
      suggestion =
        "Contact your administrator.";
      break;

    default:
      message =
        "Order data cannot be displayed right now.";
      suggestion =
        "Please refresh or retry.";
  }

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center p-6">
      <h1 className="text-3xl font-bold text-red-600 mb-4">
        Error Loading Orders
      </h1>

      <p className="text-lg mb-2">{message}</p>

      <p className="text-gray-600 mb-6">
        {suggestion}
      </p>

      <button
        onClick={retry}
        className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600 transition"
      >
        Retry
      </button>
    </div>
  );
}

export default ErrorState;