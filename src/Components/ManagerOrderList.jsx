import React, { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ManagerOrderList() {
  const [orders, setOrders] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

  // ✅ Handle login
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

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this order?");
    if (!confirmDelete) return;

    const updatedOrders = orders.filter((order) => order.id !== id);
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    toast.success("Order deleted successfully!");
  };

  // ✅ Simple login form UI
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
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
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
              className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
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

  // ✅ Main Manager Order List Page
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
              <th className="p-3">Items</th>
              <th className="p-3">Total (₹)</th>
              <th className="p-3">Date</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr key={order.id} className="border-b hover:bg-gray-50 transition">
                <td className="p-3">{index + 1}</td>
                <td className="p-3 font-semibold">{order.customer.name}</td>
                <td className="p-3">{order.customer.email}</td>
                <td className="p-3">{order.customer.contact}</td>
                <td className="p-3">{order.customer.address}</td>
                <td className="p-3">
                  <ul className="list-disc list-inside">
                    {order.items.map((item) => (
                      <li key={item.id}>
                        {item.name} × {item.qty}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="p-3 font-bold text-green-600">₹{order.total}</td>
                <td className="p-3 text-gray-500">{order.date}</td>
                <td className="p-3 text-center">
                  <button
                    onClick={() => handleDelete(order.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ToastContainer position="top-center" autoClose={1500} />
    </div>
  );
}

export default ManagerOrderList;
