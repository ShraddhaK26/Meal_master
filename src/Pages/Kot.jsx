import React, { useEffect, useState, useCallback } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/**
 * KOT (Kitchen Order Ticket)
 * - Login: vishwajeet / 12345
 * - Accept/Decline modifies same localStorage 'orders' and dispatches 'ordersUpdated'
 */
function KOT() {
  const [orders, setOrders] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  // Load Orders
  const loadOrders = useCallback(() => {
    const stored = JSON.parse(localStorage.getItem("orders")) || [];

    // Filter orders for ONLY TODAY
    const today = new Date().toLocaleDateString();
    const todaysOrders = stored.filter((o) => {
      const orderDate = new Date(o.date).toLocaleDateString();
      return orderDate === today;
    });

    setOrders(todaysOrders);
  }, []);

  useEffect(() => {
    loadOrders();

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

  // Login
  const handleLogin = (e) => {
    e.preventDefault();
    const { username, password } = credentials;
    if (username === "shraddha" && password === "12345") {
      toast.success("Login successful!");
      setIsAuthenticated(true);
    } else {
      toast.error("Invalid username or password!");
    }
  };

  // Logout (Reset auth)
  const handleLogout = () => {
    setIsAuthenticated(false);
    toast.info("Logged out successfully!");
  };

  const persistAndNotify = (updatedOrders) => {
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    window.dispatchEvent(new CustomEvent("ordersUpdated"));
  };

  const handleAccept = (id) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status: "accepted" } : o));
    setOrders(updated);
    persistAndNotify(updated);
    toast.success("Order Accepted!");
  };

  const handleDecline = (id) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status: "declined" } : o));
    setOrders(updated);
    const declined = updated.find((o) => o.id === id);
    if (declined) {
      localStorage.setItem(
        "customerNotification",
        JSON.stringify({
          message: `Sorry ${declined.customer.name}, your order for ${declined.items
            .map((i) => i.name)
            .join(", ")} is not available.`,
          date: new Date().toLocaleString(),
        })
      );
    }
    persistAndNotify(updated);
    toast.error("Order Declined!");
  };

  // AUTH SCREEN
  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <form
          onSubmit={handleLogin}
          className="bg-white p-6 shadow-lg rounded-lg w-[350px]"
        >
          <h2 className="text-2xl text-green-600 text-center font-bold mb-4">
            KOT Login
          </h2>

          <input
            type="text"
            placeholder="Username"
            value={credentials.username}
            onChange={(e) =>
              setCredentials({ ...credentials, username: e.target.value })
            }
            className="w-full mb-3 p-2 border rounded-md"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={credentials.password}
            onChange={(e) =>
              setCredentials({ ...credentials, password: e.target.value })
            }
            className="w-full mb-4 p-2 border rounded-md"
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-md"
          >
            Login
          </button>
          <ToastContainer position="top-center" autoClose={1200} />
        </form>
      </div>
    );
  }

  // NO ORDERS
  if (orders.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gray-100">
        <button onClick={handleLogout} className="mb-4 bg-red-600 text-white px-4 py-2 rounded-md">
          Logout
        </button>
        <h2 className="text-2xl font-semibold text-gray-500">
          No Orders for Today
        </h2>
      </div>
    );
  }

  // MAIN VIEW
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* TOP SECTION */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-600">
          🧾 Today's KOT Orders
        </h1>
        <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded-md">
          Logout
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className={`p-4 shadow rounded-lg border-l-4 bg-white ${
              order.status === "accepted"
                ? "border-green-500 bg-green-50"
                : order.status === "declined"
                ? "border-red-500 bg-red-50"
                : "border-blue-500"
            }`}
          >
            <h2 className="text-lg font-bold text-gray-700">
              Customer: {order.customer.name}
            </h2>
            <p className="text-gray-600">
              <strong>Contact:</strong> {order.customer.contact}
            </p>

            <h3 className="font-semibold text-gray-800 mt-3">Menu Items:</h3>
            <ul className="list-disc ml-5 text-gray-700">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.name} × {item.qty}
                </li>
              ))}
            </ul>

            <div className="flex gap-3 mt-4">
              {order.status === "accepted" ? (
                <button className="bg-green-600 text-white px-4 py-2 rounded-md w-full">
                  ✔ Accepted
                </button>
              ) : order.status === "declined" ? (
                <button className="bg-red-600 text-white px-4 py-2 rounded-md w-full">
                  ✖ Declined
                </button>
              ) : (
                <>
                  <button
                    onClick={() => handleAccept(order.id)}
                    className="bg-green-500 text-white px-4 py-2 rounded-md w-full"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleDecline(order.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-md w-full"
                  >
                    Decline
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <ToastContainer position="top-center" autoClose={1200} />
    </div>
  );
}

export default KOT;
