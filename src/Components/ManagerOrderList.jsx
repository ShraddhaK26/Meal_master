import React, { useEffect, useState, useCallback } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * ManagerOrderList
 * - Login: vishu / 12345
 * - Accept -> sets status = "accepted"
 * - Decline -> sets status = "declined" + stores customerNotification
 * - Emits 'ordersUpdated' CustomEvent after modifying localStorage so other components update
 */
function ManagerOrderList() {
  const [orders, setOrders] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Load orders from localStorage
  const loadOrders = useCallback(() => {
    const stored = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(stored);
  }, []);

  useEffect(() => {
    loadOrders();

    // listen for updates from other components/tabs
    const onOrdersUpdated = () => loadOrders();
    const onStorage = (e) => {
      if (e.key === "orders") loadOrders();
    };

    window.addEventListener("ordersUpdated", onOrdersUpdated);
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("ordersUpdated", onOrdersUpdated);
      window.removeEventListener("storage", onStorage);
    };
  }, [loadOrders]);

  const handleLogin = (e) => {
    e.preventDefault();
    const { username, password } = credentials;
    if (username === "vishu" && password === "12345") {
      toast.success("Login successful!");
      setIsAuthenticated(true);
    } else {
      toast.error("Invalid username or password!");
    }
  };

  // Update localStorage + dispatch update event
  const persistAndNotify = (updatedOrders) => {
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    // also write a timestamp to trigger storage in other tabs (optional)
    localStorage.setItem("orders_lastUpdated", Date.now().toString());
    // Custom event for same-tab components
    window.dispatchEvent(new CustomEvent("ordersUpdated"));
  };

  const handleAccept = (id) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status: "accepted" } : o
    );
    setOrders(updated);
    persistAndNotify(updated);
    toast.success("✅ Order accepted");
  };

  const handleDecline = (id) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status: "declined" } : o
    );
    // save a customer notification so customer page can show it later
    const declinedOrder = updated.find((o) => o.id === id);
    if (declinedOrder) {
      localStorage.setItem(
        "customerNotification",
        JSON.stringify({
          message: `Sorry ${declinedOrder.customer.name}, your order for ${declinedOrder.items
            .map((i) => i.name)
            .join(", ")} is not available.`,
          date: new Date().toLocaleString(),
        })
      );
    }
    setOrders(updated);
    persistAndNotify(updated);
    toast.error("❌ Order declined and customer notified");
  };

  const handleViewSummary = (order) => setSelectedOrder(order);
  const handleCloseSummary = () => setSelectedOrder(null);

  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <form
          onSubmit={handleLogin}
          className="bg-white shadow-lg rounded-lg p-8 w-[350px]"
        >
          <h2 className="text-2xl font-bold text-center text-green-600 mb-6">
            Manager Login
          </h2>

          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Username</label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) =>
                setCredentials({ ...credentials, username: e.target.value })
              }
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500"
              placeholder="Enter username"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-600 mb-2">Password</label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-green-500"
              placeholder="Enter password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
          >
            Login
          </button>

          <ToastContainer position="top-center" autoClose={1500} />
        </form>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-2xl text-gray-600 font-semibold">
          No Orders Placed Yet
        </h2>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-green-600 mb-6 text-center">
        🍽️ Manager — Order List
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-green-500 text-white text-left">
              <th className="p-3">#</th>
              <th className="p-3">Customer Name</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Total (₹)</th>
              <th className="p-3">Date</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr
                key={order.id}
                className={`border-b transition ${
                  order.status === "accepted"
                    ? "bg-green-50 border-l-4 border-green-500"
                    : order.status === "declined"
                    ? "bg-red-50 border-l-4 border-red-500"
                    : "hover:bg-gray-50"
                }`}
              >
                <td className="p-3">{index + 1}</td>
                <td className="p-3 font-semibold">{order.customer.name}</td>
                <td className="p-3">{order.customer.contact}</td>
                <td className="p-3 font-bold text-green-600">₹{order.total}</td>
                <td className="p-3 text-gray-500">{order.date}</td>
                <td className="p-3 text-center space-x-2">
                  {order.status === "accepted" ? (
                    <span className="text-green-600 font-semibold text-sm bg-green-100 px-3 py-1 rounded-md">
                      ✅ Accepted
                    </span>
                  ) : order.status === "declined" ? (
                    <span className="text-red-600 font-semibold text-sm bg-red-100 px-3 py-1 rounded-md">
                      ❌ Declined
                    </span>
                  ) : (
                    <>
                      <button
                        onClick={() => handleAccept(order.id)}
                        className="bg-green-500 text-white px-4 py-2 rounded-md font-medium hover:bg-green-600"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleDecline(order.id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-md font-medium hover:bg-red-600"
                      >
                        Decline
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleViewSummary(order)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-600"
                  >
                    View Summary
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Summary Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-[420px] rounded-lg shadow-lg p-6 relative">
            <button
              onClick={handleCloseSummary}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-green-600 mb-4 text-center">
              Order Summary
            </h2>

            <p>
              <strong>Name:</strong> {selectedOrder.customer.name}
            </p>
            <p>
              <strong>Contact:</strong> {selectedOrder.customer.contact}
            </p>
            <p>
              <strong>Address:</strong> {selectedOrder.customer.address}
            </p>

            <h3 className="mt-4 font-semibold text-gray-800 mb-2">Items:</h3>
            <ul className="list-disc list-inside text-sm text-gray-700">
              {selectedOrder.items.map((item) => (
                <li key={item.id}>
                  {item.name} × {item.qty}
                </li>
              ))}
            </ul>

            <p className="mt-4 font-bold text-lg text-green-700">
              Total: ₹{selectedOrder.total}
            </p>
          </div>
        </div>
      )}

      <ToastContainer position="top-center" autoClose={1400} />
    </div>
  );
}

export default ManagerOrderList;
