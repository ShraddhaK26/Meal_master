import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ManagerOrderList() {
  const [orders, setOrders] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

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

  // ✅ Confirm Order
  const handleConfirm = (id) => {
    const updatedOrders = orders.map((order) =>
      order.id === id ? { ...order, status: "confirmed" } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    toast.success("✅ Order confirmed!");
  };

  // ✅ Decline Order (mark declined + notify customer)
  const handleDecline = (id) => {
    const updatedOrders = orders.map((order) => {
      if (order.id === id) {
        // Save decline message for customer
        localStorage.setItem(
          "customerNotification",
          JSON.stringify({
            message: `Sorry ${order.customer.name}, your order for ${order.items
              .map((item) => item.name)
              .join(", ")} is not available.`,
            date: new Date().toLocaleString(),
          })
        );
        return { ...order, status: "declined" };
      }
      return order;
    });

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    toast.error("❌ Order declined and customer notified!");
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
        🍽️ Order List
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-green-500 text-white text-left">
              <th className="p-3">#</th>
              <th className="p-3">Customer Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Address</th>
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
                  order.status === "confirmed"
                    ? "bg-green-50 border-l-4 border-green-500"
                    : order.status === "declined"
                    ? "bg-red-50 border-l-4 border-red-500"
                    : "hover:bg-gray-50"
                }`}
              >
                <td className="p-3">{index + 1}</td>
                <td className="p-3 font-semibold">{order.customer.name}</td>
                <td className="p-3">{order.customer.email}</td>
                <td className="p-3">{order.customer.contact}</td>
                <td className="p-3">{order.customer.address}</td>
                <td className="p-3 font-bold text-green-600">₹{order.total}</td>
                <td className="p-3 text-gray-500">{order.date}</td>
                <td className="p-3 text-center space-x-2">
                  {order.status === "confirmed" ? (
                    <span className="text-green-600 font-semibold text-sm bg-green-100 px-3 py-1 rounded-md">
                      ✅ Confirmed
                    </span>
                  ) : order.status === "declined" ? (
                    <span className="text-red-600 font-semibold text-sm bg-red-100 px-3 py-1 rounded-md">
                      ❌ Declined
                    </span>
                  ) : (
                    <>
                      <button
                        onClick={() => handleConfirm(order.id)}
                        className="bg-green-500 text-white px-4 py-2 rounded-md font-medium hover:bg-green-600"
                      >
                        Confirm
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

      {/* ✅ Order Summary Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-[400px] rounded-lg shadow-lg p-6 relative">
            <button
              onClick={handleCloseSummary}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-green-600 mb-4 text-center">
              Order Summary
            </h2>

            <p><strong>Name:</strong> {selectedOrder.customer.name}</p>
            <p><strong>Email:</strong> {selectedOrder.customer.email}</p>
            <p><strong>Contact:</strong> {selectedOrder.customer.contact}</p>
            <p><strong>Address:</strong> {selectedOrder.customer.address}</p>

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

      <ToastContainer position="top-center" autoClose={1500} />
    </div>
  );
}

export default ManagerOrderList;
