/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useCallback } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { jsPDF } from "jspdf";
import { useNavigate } from "react-router-dom";


function ManagerOrderList() {
  const [orders, setOrders] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [selectedOrder, setSelectedOrder] = useState(null);  
  const [showPast, setShowPast] = useState(false);

  // Load Orders from LocalStorage
  const loadOrders = useCallback(() => {
    const stored = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(stored);
  }, []);

  // Revenue button
const navigate = useNavigate();

//KOt 
const [kotMessage, setKotMessage] = useState(null);


  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const isToday = (dateStr) => {
    const orderDate = new Date(dateStr).toDateString();
    const today = new Date().toDateString();
    return orderDate === today;
  };

  const todayOrders = orders.filter((order) => isToday(order.date));
  const pastOrders = orders.filter((order) => !isToday(order.date));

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

  const updateOrders = (updatedList) => {
    setOrders(updatedList);
    localStorage.setItem("orders", JSON.stringify(updatedList));
  };

  const handleAccept = (id) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status: "accepted" } : o
    );
    updateOrders(updated);
    toast.success("Order Accepted!");
  };

  const handleDecline = (id) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status: "declined" } : o
    );
    updateOrders(updated);
    toast.error("Order Declined!");
  };

  const handleViewSummary = (order) => setSelectedOrder(order);
  const handleCloseSummary = () => setSelectedOrder(null);

  const downloadPDF = () => {
    if (pastOrders.length === 0) {
      toast.error("No past orders to download!");
      return;
    }

    const doc = new jsPDF();
    doc.text("📦 Past Orders Report", 10, 10);

    let y = 20;
    pastOrders.forEach((o, i) => {
      doc.text(`${i + 1}. Name: ${o.customer.name}`, 10, y);
      doc.text(`   Total: ₹${o.total}`, 10, y + 6);
      doc.text(`   Date: ${o.date}`, 10, y + 12);
      doc.text(`   Status: ${o.status}`, 10, y + 18);
      y += 25;
    });

    doc.save("PastOrders_Report.pdf");
    toast.success("PDF Downloaded!");
  };

  const handleLogout = () => {
    toast.success("Logged Out!");
    window.location.reload();
  };

  //** */

  useEffect(() => {
  const storedMessage = JSON.parse(localStorage.getItem("customerNotification"));
  if (storedMessage) {
    setKotMessage(storedMessage);
  }
}, []);


  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <form onSubmit={handleLogin} className="bg-white shadow-lg rounded-lg p-8 w-[350px]">
          <h2 className="text-2xl font-bold text-center text-green-600 mb-6">Manager Login</h2>
          <input
            type="text"
            placeholder="Username"
            className="w-full p-2 border rounded mb-3"
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 border rounded mb-5"
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
          />
          <button className="w-full bg-green-600 text-white py-2 rounded">Login</button>
          <ToastContainer position="top-center" autoClose={1500} />
        </form>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      {/* 🔴 LOGOUT BUTTON */}
      <button
        onClick={handleLogout}
        className="bg-red-600 text-white px-4 py-2 rounded-md float-right hover:bg-red-700"
      >
        Logout
      </button>

      <h1 className="text-3xl font-bold text-green-600 mb-6 text-center">
        🍽️ Manager — Order List
      </h1>

      {/* 🟣 VIEW PAST ORDERS BUTTON */}
      <button
        onClick={() => setShowPast(true)}
        className="slide-btn bg-gradient-to-r from-purple-400 to-purple-600 text-white px-4 py-2 rounded-md font-medium hover:scale-105 transition-transform duration-300 shadow-md"
      >
        View Past Orders
      </button>

      {/* 🟢 TODAY'S ORDERS */}
      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6 mt-4">
        {todayOrders.length === 0 ? (
          <p className="text-center text-gray-600 font-semibold">No orders placed today</p>
        ) : (
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-green-500 text-white">
                <th className="p-3 text-center w-[50px]">#</th>
                <th className="p-3 text-left w-[150px]">Name</th>
                <th className="p-3 text-center w-[120px]">Total</th>
                <th className="p-3 text-center w-[120px]">Status</th>
                <th className="p-3 text-center w-[200px]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {todayOrders.map((order, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="p-3 text-center">{i + 1}</td>
                  <td className="p-3 text-left">{order.customer.name}</td>
                  <td className="p-3 text-center text-green-600">₹{order.total}</td>
                  <td className="p-3 text-center font-semibold">
                    {order.status === "accepted" && <span className="text-green-600">Accepted</span>}
                    {order.status === "declined" && <span className="text-red-600">Declined</span>}
                    {!order.status && <span className="text-gray-500">Pending</span>}
                  </td>
                  <td className="p-3 flex justify-center gap-2">
                    <button onClick={() => handleViewSummary(order)} className="bg-blue-500 text-white px-3 py-1 rounded">
                      View
                    </button>
                    <button onClick={() => handleAccept(order.id)} className="bg-green-600 text-white px-3 py-1 rounded">
                      Accept
                    </button>
                    <button onClick={() => handleDecline(order.id)} className="bg-red-600 text-white px-3 py-1 rounded">
                      Decline
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* 🟠 VIEW PAST ORDERS POPUP */}
      {showPast && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-[500px]rounded-lg shadow-lg p-6 relative">
            <button onClick={() => setShowPast(false)} className="absolute top-2 right-2">✕</button>
            <h2 className="text-xl font-bold mb-4 text-center">📦 Past Orders</h2>

 <button
  onClick={() => navigate("/revenue")}  // <-- Navigate to RevenueChart
  className="bg-blue-600 text-white w-full py-2 rounded-md hover:bg-blue-700 mt-2"
>
  📊 Revenue Report
</button>





            <button
              onClick={downloadPDF}
              className="bg-green-600 text-white w-full mt-4 py-2 rounded-md hover:bg-green-700"
            >
              📄 Download PDF Report
            </button>
          </div>
        </div>
      )}

      {/* 🔵 VIEW BUTTON POPUP – CUSTOMER DETAILS */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-[450px] rounded-lg shadow-lg p-6 relative">
            <button onClick={handleCloseSummary} className="absolute top-2 right-2">✕</button>
            <h2 className="text-xl font-bold mb-4 text-center">🧾 Order Summary</h2>

            <p><b>👤 Name:</b> {selectedOrder.customer.name}</p>
            <p><b>📞 Phone:</b> {selectedOrder.customer.phone}</p>
            <p><b>📍 Address:</b> {selectedOrder.customer.address}</p>
            <p><b>💰 Total:</b> ₹{selectedOrder.total}</p>
            <p><b>📅 Date:</b> {selectedOrder.date}</p>
            <p><b>Status:</b> {selectedOrder.status || "Pending"}</p>

            <button
              onClick={handleCloseSummary}
              className="bg-green-600 text-white w-full mt-4 py-2 rounded-md hover:bg-green-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* 🔴 KOT Declined Message Popup */}
{kotMessage && (
  <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg w-[400px] relative">
      <button
        className="absolute top-2 right-2 text-gray-600"
        onClick={() => {
          setKotMessage(null);
          localStorage.removeItem("customerNotification"); // clear message
        }}
      >
        ✕
      </button>

      <h2 className="text-lg font-bold text-red-600 mb-3">
        ⚠ Order Declined by Kitchen Staff
      </h2>

      <p className="text-gray-700">{kotMessage.message}</p>
      <p className="text-sm text-gray-500 mt-2">📅 {kotMessage.date}</p>
    </div>
  </div>
)}


      <ToastContainer position="top-center" autoClose={1500} />
    </div>
    
  );
  
}

export default ManagerOrderList;
