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
  const [kotMessage, setKotMessage] = useState(null);

  const navigate = useNavigate();

  // Load Orders
  const loadOrders = useCallback(() => {
    const stored = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(stored);
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // Date comparison function
  const isToday = (dateStr) => {
    if (!dateStr) return false;
    
    try {
      const orderDate = new Date(dateStr);
      const today = new Date();
      
      // Reset times to compare only dates
      const orderDateOnly = new Date(orderDate.getFullYear(), orderDate.getMonth(), orderDate.getDate());
      const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      
      return orderDateOnly.getTime() === todayOnly.getTime();
    } catch (error) {
      console.error("Error parsing date:", dateStr, error);
      return false;
    }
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

  // Generate PDF with ALL past orders in tabular format
const downloadPastOrdersPDF = () => {
  if (pastOrders.length === 0) {
    toast.error("No past orders found to download!");
    return;
  }

  const doc = new jsPDF();

  // Title Section
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("PAST ORDERS HISTORICAL REPORT", 105, 20, null, null, "center");
  
  // Date and Info
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text(`Report Date: ${new Date().toDateString()}`, 10, 35);
  doc.text(`Total Past Orders: ${pastOrders.length}`, 150, 35);
  
  // Table Header
  let y = 45;
  
  // Table Header Background
  doc.setFillColor(52, 73, 94);
  doc.rect(10, y, 190, 10, 'F');
  
  // Header Text
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  
  // Define column positions for past orders
  const pastColumns = [
    { title: "#", x: 15, width: 10 },
    { title: "CUSTOMER NAME", x: 25, width: 45 },
    { title: "PHONE", x: 80, width: 35 },
    { title: "TOTAL", x: 120, width: 25 },
    { title: "STATUS", x: 150, width: 25 },
    { title: "ORDER DATE", x: 180, width: 25 }
  ];
  
  // Draw column headers
  pastColumns.forEach(col => {
    doc.text(col.title, col.x, y + 7);
  });
  
  y += 12;

  // Table Rows
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  
  // Sort past orders by date (newest first)
  const sortedPastOrders = [...pastOrders].sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  });

  sortedPastOrders.forEach((order, index) => {
    // Check for page break
    if (y > 270) {
      doc.addPage();
      y = 20;
      
      // Add header on new page
      doc.setFillColor(52, 73, 94);
      doc.rect(10, y, 190, 10, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text("PAST ORDERS REPORT (Continued)", 105, y + 7, null, null, "center");
      y += 15;
      
      // Redraw column headers
      doc.setFillColor(52, 73, 94);
      doc.rect(10, y, 190, 10, 'F');
      doc.setTextColor(255, 255, 255);
      pastColumns.forEach(col => {
        doc.text(col.title, col.x, y + 7);
      });
      y += 12;
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
    }
    
    // Alternating row colors
    if (index % 2 === 0) {
      doc.setFillColor(250, 250, 250);
      doc.rect(10, y - 2, 190, 8, 'F');
    }
    
    // Row border
    doc.setDrawColor(240, 240, 240);
    doc.setLineWidth(0.2);
    doc.line(10, y + 5, 200, y + 5);
    
    // Get customer details
    let customerName = "Customer";
    let phoneNumber = "N/A";
    
    if (order.customer) {
      customerName = order.customer.name || customerName;
      phoneNumber = order.customer.phone || order.customer.contact || order.customer.mobile || phoneNumber;
    } else {
      customerName = order.name || customerName;
      phoneNumber = order.phone || order.contact || order.mobile || phoneNumber;
    }
    
    // Column 1: Row Number
    doc.setFont("helvetica", "bold");
    doc.text(`${index + 1}`, pastColumns[0].x, y + 5);
    doc.setFont("helvetica", "normal");
    
    // Column 2: Customer Name
    const displayName = customerName.length > 20 ? customerName.substring(0, 20) + "..." : customerName;
    doc.text(displayName, pastColumns[1].x, y + 5);
    
    // Column 3: Phone
    const displayPhone = phoneNumber.length > 12 ? phoneNumber.substring(0, 12) + "..." : phoneNumber;
    doc.text(displayPhone, pastColumns[2].x, y + 5);
    
    // Column 4: Total
    doc.text(`₹${order.total || "0"}`, pastColumns[3].x, y + 5);
    
    // Column 5: Status
    const status = order.status || "Pending";
    doc.setFont("helvetica", "bold");
    if (status === "accepted") {
      doc.setTextColor(0, 128, 0);
      doc.text("ACCEPTED", pastColumns[4].x, y + 5);
    } else if (status === "declined") {
      doc.setTextColor(255, 0, 0);
      doc.text("DECLINED", pastColumns[4].x, y + 5);
    } else {
      doc.setTextColor(255, 165, 0);
      doc.text("PENDING", pastColumns[4].x, y + 5);
    }
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    
    // Column 6: Order Date
    let orderDate = "N/A";
    if (order.date) {
      try {
        const dateObj = new Date(order.date);
        orderDate = dateObj.toLocaleDateString();
      } catch (e) {
        orderDate = "N/A";
      }
    }
    doc.text(orderDate, pastColumns[5].x, y + 5);
    
    y += 10;
  });

  // Summary Section
  if (y > 240) {
    doc.addPage();
    y = 20;
  }
  
  // Calculate statistics
  const acceptedPast = sortedPastOrders.filter(o => o.status === "accepted").length;
  const declinedPast = sortedPastOrders.filter(o => o.status === "declined").length;
  const pendingPast = sortedPastOrders.filter(o => !o.status || o.status === "pending").length;
  const pastRevenue = sortedPastOrders.reduce((sum, order) => {
    const total = parseFloat(order.total) || 0;
    return sum + total;
  }, 0);
  
  // Summary Box
  doc.setFillColor(245, 245, 245);
  doc.rect(10, y, 190, 40, 'F');
  doc.setDrawColor(200, 200, 200);
  doc.rect(10, y, 190, 40, 'S');
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("REPORT SUMMARY", 15, y + 10);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Total Orders: ${sortedPastOrders.length}`, 15, y + 20);
  doc.text(`Total Revenue: ₹${pastRevenue.toFixed(2)}`, 15, y + 28);
  doc.text(`Accepted: ${acceptedPast}`, 100, y + 20);
  doc.text(`Declined: ${declinedPast}`, 100, y + 28);
  doc.text(`Pending: ${pendingPast}`, 150, y + 20);
  
  // Footer
  doc.setFontSize(9);
  doc.setTextColor(150, 150, 150);
  doc.text(`Report generated on: ${new Date().toLocaleString()}`, 105, 285, null, null, "center");
  doc.text("Restaurant Management System - Historical Records", 105, 290, null, null, "center");

  doc.save(`Past_Orders_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  toast.success(`Past Orders PDF Downloaded! (${sortedPastOrders.length} orders)`);
};
  // NEW: Generate PDF for Today's Orders
 
// Generate interactive PDF for Today's Orders with clean tabular format
const downloadTodayOrdersPDF = () => {
  if (todayOrders.length === 0) {
    toast.error("No orders placed today to download!");
    return;
  }

  const doc = new jsPDF();

  // Professional Header (NO EMOJIS)
  doc.setFillColor(41, 128, 185); // Blue background
  doc.rect(0, 0, 210, 35, 'F');
  
  doc.setTextColor(255, 255, 255); // White text
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("TODAY'S ORDERS REPORT", 105, 18, null, null, "center");
  
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text(`Date: ${new Date().toDateString()}`, 105, 26, null, null, "center");
  
  // Restaurant Info
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(9);
  doc.text("Restaurant Management System", 105, 32, null, null, "center");
  
  // Reset text color for content
  doc.setTextColor(0, 0, 0);
  
  let y = 45;
  
  // Summary Stats in a nice box
  doc.setFillColor(240, 248, 255); // Light blue background
  doc.roundedRect(10, y, 190, 25, 3, 3, 'F');
  doc.setDrawColor(200, 200, 200);
  doc.roundedRect(10, y, 190, 25, 3, 3, 'S');
  
  // Calculate statistics
  const acceptedToday = todayOrders.filter(o => o.status === "accepted").length;
  const declinedToday = todayOrders.filter(o => o.status === "declined").length;
  const pendingToday = todayOrders.filter(o => !o.status || o.status === "pending").length;
  const todayRevenue = todayOrders.reduce((sum, order) => sum + (parseFloat(order.total) || 0), 0);
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("DAILY STATISTICS", 15, y + 10);
  
  doc.setFont("helvetica", "normal");
  doc.text(`Total Orders: ${todayOrders.length}`, 15, y + 17);
  doc.text(`Revenue: Rs.${todayRevenue.toFixed(2)}`, 60, y + 17);
  
  // Status counts with colors (NO EMOJIS)
  doc.setTextColor(46, 204, 113); // Green
  doc.text(`Accepted: ${acceptedToday}`, 105, y + 17);
  doc.setTextColor(231, 76, 60); // Red
  doc.text(`Declined: ${declinedToday}`, 140, y + 17);
  doc.setTextColor(255, 193, 7); // Yellow
  doc.text(`Pending: ${pendingToday}`, 175, y + 17);
  
  doc.setTextColor(0, 0, 0);
  
  y += 35;

  // MAIN INTERACTIVE TABLE
  // Table Header - Professional Style
  doc.setFillColor(52, 73, 94); // Dark blue header
  doc.roundedRect(10, y, 190, 15, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("ORDERS TABLE", 105, y + 10, null, null, "center");
  
  y += 20;

  // Column Headers (NO EMOJIS)
  doc.setFillColor(41, 128, 185); // Blue header
  doc.roundedRect(10, y, 190, 12, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  
  // Define column positions and titles (NO EMOJIS)
  const columns = [
    { title: "No", width: 10, x: 15 },
    { title: "Customer Name", width: 45, x: 25 },
    { title: "Contact", width: 40, x: 75 },
    { title: "Address", width: 40, x: 120 },
    { title: "Total", width: 30, x: 165 },
    { title: "Status", width: 25, x: 200 }
  ];
  
  // Draw column headers
  columns.forEach(col => {
    doc.text(col.title, col.x, y + 8);
  });
  
  y += 15;

  // Table Rows with Interactive Design
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  
  todayOrders.forEach((order, index) => {
    // Check for page break
    if (y > 270) {
      doc.addPage();
      y = 20;
      // Add header on new page
      doc.setFillColor(41, 128, 185);
      doc.rect(0, 0, 210, 15, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("ORDERS TABLE - Continued", 105, 10, null, null, "center");
      doc.setTextColor(0, 0, 0);
      y = 30;
      
      // Redraw column headers
      doc.setFillColor(41, 128, 185);
      doc.roundedRect(10, y, 190, 12, 2, 2, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      columns.forEach(col => {
        doc.text(col.title, col.x, y + 8);
      });
      y += 15;
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
    }
    
    // Alternate row shading for better readability
    if (index % 2 === 0) {
      doc.setFillColor(250, 250, 250);
      doc.rect(10, y - 5, 190, 12, 'F');
    }
    
    // Add subtle row border
    doc.setDrawColor(240, 240, 240);
    doc.setLineWidth(0.3);
    doc.line(10, y + 5, 200, y + 5);
    
    // Get customer details
    let customerName = "Customer";
    let phoneNumber = "Not Available";
    let customerAddress = "Not Available";
    
    if (order.customer) {
      customerName = order.customer.name || customerName;
      phoneNumber = order.customer.phone || order.customer.contact || order.customer.mobile || phoneNumber;
      customerAddress = order.customer.address || customerAddress;
    } else {
      customerName = order.name || customerName;
      phoneNumber = order.phone || order.contact || order.mobile || phoneNumber;
      customerAddress = order.address || customerAddress;
    }
    
    // Row 1: Basic Info
    // Order number
    doc.setFont("helvetica", "bold");
    doc.text(`${index + 1}`, columns[0].x, y);
    doc.setFont("helvetica", "normal");
    
    // Customer name (truncate if too long)
    const displayName = customerName.length > 15 ? customerName.substring(0, 15) + "..." : customerName;
    doc.text(displayName, columns[1].x, y);
    
    // Phone
    const displayPhone = phoneNumber.length > 12 ? phoneNumber.substring(0, 12) + "..." : phoneNumber;
    doc.text(displayPhone, columns[2].x, y);
    
    // Address (truncate)
    const displayAddress = customerAddress.length > 15 ? customerAddress.substring(0, 15) + "..." : customerAddress;
    doc.text(displayAddress, columns[3].x, y);
    
    // Total
    doc.text(`Rs.${order.total || "0"}`, columns[4].x, y);
    
    // Status with simple text (NO EMOJIS)
    const status = order.status || "Pending";
    doc.setFont("helvetica", "bold");
    if (status === "accepted") {
      doc.setTextColor(46, 204, 113); // Green
      doc.text("ACC", columns[5].x, y);
    } else if (status === "declined") {
      doc.setTextColor(231, 76, 60); // Red
      doc.text("DEC", columns[5].x, y);
    } else {
      doc.setTextColor(255, 193, 7); // Yellow
      doc.text("PEN", columns[5].x, y);
    }
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    
    y += 7;
    
    // Row 2: Additional Details
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    
    // Order Time
    let orderTime = "Time: N/A";
    if (order.date) {
      try {
        const dateObj = new Date(order.date);
        orderTime = `Ordered: ${dateObj.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`;
      } catch (e) {
        orderTime = `Time: ${order.date}`;
      }
    }
    doc.text(orderTime, columns[1].x, y);
    
    // Order ID
    const orderId = `ID: ${order.id || index + 1}`;
    doc.text(orderId, columns[3].x, y);
    
    // Status text
    doc.text(status.toUpperCase(), columns[5].x, y);
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    
    y += 10;
    
    // Add spacing between rows
    y += 3;
  });

  // Add summary footer
  if (y > 250) {
    doc.addPage();
    y = 30;
  }
  
  // Summary footer (NO EMOJIS)
  doc.setFillColor(245, 245, 245);
  doc.roundedRect(10, y, 190, 25, 3, 3, 'F');
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.roundedRect(10, y, 190, 25, 3, 3, 'S');
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("REPORT SUMMARY", 15, y + 8);
  
  doc.setFont("helvetica", "normal");
  doc.text(`Total Orders: ${todayOrders.length}`, 15, y + 15);
  doc.text(`Total Revenue: Rs.${todayRevenue.toFixed(2)}`, 80, y + 15);
  doc.text(`Generated: ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`, 140, y + 15);
  
  // Legend for status indicators (NO EMOJIS)
  y += 20;
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text("Status Legend: ", 15, y);
  doc.setTextColor(46, 204, 113);
  doc.text("ACC = Accepted", 40, y);
  doc.setTextColor(231, 76, 60);
  doc.text(" DEC = Declined", 85, y);
  doc.setTextColor(255, 193, 7);
  doc.text(" PEN = Pending", 130, y);
  
  // Footer
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text("Page 1 of 1 - Restaurant Management System", 105, 285, null, null, "center");
  doc.text(`Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`, 105, 290, null, null, "center");

  doc.save(`Today_Orders_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  toast.success(`Today's Orders PDF Downloaded! (${todayOrders.length} orders)`);
};

  const handleLogout = () => {
    toast.success("Logged Out!");
    window.location.reload();
  };

  // Load KOT Declined message
  useEffect(() => {
    const storedMessage = JSON.parse(localStorage.getItem("customerNotification"));
    if (storedMessage) setKotMessage(storedMessage);
  }, []);

  // ----------------- LOGIN SCREEN -----------------
  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <form className="bg-white shadow-lg rounded-lg p-8 w-[350px]" onSubmit={handleLogin}>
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

  // ----------------- MAIN SCREEN -----------------
  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      {/* LOGOUT BUTTON */}
      <button
        onClick={handleLogout}
        className="bg-red-600 text-white px-4 py-2 rounded-md float-right hover:bg-red-700"
      >
        Logout
      </button>

      <h1 className="text-3xl font-bold text-green-600 mb-6 text-center">
        🍽️ Manager — Order List
      </h1>

      <button
        onClick={() => setShowPast(true)}
        className="bg-gradient-to-r from-purple-400 to-purple-600 text-white px-4 py-2 rounded-md shadow-md hover:scale-105 transition-transform"
      >
        View Past Orders ({pastOrders.length})
      </button>

      {/* ---------------- TODAY'S ORDERS TABLE ---------------- */}
      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-6 mt-4">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-green-700">
            📅 Today's Orders ({todayOrders.length})
          </h2>
          <p className="text-gray-600">
            Total Orders: {orders.length} | Past Orders: {pastOrders.length}
          </p>
        </div>
        
        {todayOrders.length === 0 ? (
          <p className="text-center text-gray-600 font-semibold">No orders placed today</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-green-500 text-white">
                <th className="p-3">#</th>
                <th className="p-3">Name</th>
                <th className="p-3 text-center">Total</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">Date</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {todayOrders.map((order, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="p-3 text-center">{i + 1}</td>
                  <td className="p-3">{order.customer?.name || "N/A"}</td>
                  <td className="p-3 text-center text-green-600">₹{order.total || "0"}</td>

                  <td className="p-3 text-center">
                    {order.status === "accepted" && <span className="text-green-600">Accepted</span>}
                    {order.status === "declined" && <span className="text-red-600">Declined</span>}
                    {!order.status && <span className="text-gray-500">Pending</span>}
                  </td>
                  
                  <td className="p-3 text-center text-sm">
                    {order.date || "N/A"}
                  </td>

                  <td className="p-3 flex justify-center gap-2">
                    <button
                      onClick={() => handleViewSummary(order)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      View
                    </button>
                    
                    {/* Show Accept button only if order is NOT declined */}
                    {order.status !== "declined" && (
                      <button
                        onClick={() => handleAccept(order.id)}
                        className={`bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 ${
                          order.status === "accepted" ? "opacity-70 cursor-not-allowed" : ""
                        }`}
                        disabled={order.status === "accepted"}
                      >
                        {order.status === "accepted" ? "Accepted" : "Accept"}
                      </button>
                    )}
                    
                    {/* Show Decline button only if order is NOT accepted */}
                    {order.status !== "accepted" && (
                      <button
                        onClick={() => handleDecline(order.id)}
                        className={`bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 ${
                          order.status === "declined" ? "opacity-70 cursor-not-allowed" : ""
                        }`}
                        disabled={order.status === "declined"}
                      >
                        {order.status === "declined" ? "Declined" : "Decline"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* --------------- DOWNLOAD TODAY'S ORDERS BUTTON AT BOTTOM --------------- */}
      <div className="mt-8 p-6 bg-white shadow-lg rounded-lg">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-green-700 mb-2">📥 Export Reports</h2>
            <p className="text-gray-600">Download order reports for record keeping</p>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={downloadTodayOrdersPDF}
              disabled={todayOrders.length === 0}
              className={`px-6 py-3 rounded-lg text-white font-medium flex items-center gap-2 ${
                todayOrders.length === 0 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800'
              }`}
            >
              <span className="text-xl">📅</span>
              Download Today's Orders ({todayOrders.length})
            </button>
          </div>
        </div>
      </div>

      {/* ------------------ PAST ORDERS POPUP ------------------ */}
      {showPast && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-[550px] rounded-lg p-6 shadow-lg relative max-h-[80vh] overflow-y-auto">

            <button onClick={() => setShowPast(false)} className="absolute top-2 right-2 text-xl">✕</button>

            <h2 className="text-2xl font-bold mb-4 text-center text-purple-600">📦 Past Orders Report</h2>

            <div className="mb-6 p-4 bg-gray-50 rounded-lg border">
              <h3 className="font-bold text-lg mb-2">📊 Order Statistics:</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 bg-white rounded">
                  <p className="font-semibold">Total All Orders</p>
                  <p className="text-2xl font-bold text-blue-600">{orders.length}</p>
                </div>
                <div className="p-2 bg-white rounded">
                  <p className="font-semibold">Today's Orders</p>
                  <p className="text-2xl font-bold text-green-600">{todayOrders.length}</p>
                </div>
                <div className="p-2 bg-white rounded">
                  <p className="font-semibold">Past Orders</p>
                  <p className="text-2xl font-bold text-purple-600">{pastOrders.length}</p>
                </div>
                <div className="p-2 bg-white rounded">
                  <p className="font-semibold">Past Revenue</p>
                  <p className="text-xl font-bold text-green-600">
                    ₹{pastOrders.reduce((sum, o) => sum + (parseFloat(o.total) || 0), 0).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            {/* Preview of Past Orders */}
            {pastOrders.length > 0 && (
              <div className="mb-4">
                <h3 className="font-bold mb-2">📝 Past Orders Preview:</h3>
                <div className="max-h-40 overflow-y-auto border rounded p-2">
                  {pastOrders.slice(0, 5).map((order, i) => (
                    <div key={i} className="flex justify-between items-center p-2 border-b">
                      <span className="font-medium">{order.customer?.name || "Customer"}</span>
                      <span className="text-sm">₹{order.total || "0"} • {order.date || "No date"}</span>
                    </div>
                  ))}
                  {pastOrders.length > 5 && (
                    <p className="text-center text-gray-500 text-sm p-2">
                      ... and {pastOrders.length - 5} more orders
                    </p>
                  )}
                </div>
              </div>
            )}

            <button
              onClick={() => navigate("/revenue")}
              className="bg-blue-600 text-white w-full py-3 rounded-md hover:bg-blue-700 mb-3 flex items-center justify-center gap-2"
            >
              <span className="text-xl">📊</span>
              Revenue Report
            </button>

            <button
              onClick={downloadPastOrdersPDF}
              disabled={pastOrders.length === 0}
              className={`relative w-full py-3 rounded-lg text-white transition-all shadow-md flex items-center justify-center gap-2 ${
                pastOrders.length === 0 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800'
              }`}
            >
              <span className="text-xl">📄</span>
              {pastOrders.length === 0 
                ? 'No Past Orders to Download' 
                : `Download Past Orders PDF (${pastOrders.length} orders)`}
            </button>

            <p className="text-sm text-gray-500 mt-4 text-center">
              Past orders are all orders not from today ({new Date().toDateString()})
            </p>

          </div>
        </div>
      )}

      {/* ------------------ VIEW ORDER SUMMARY ------------------ */}
    {selectedOrder && (
  <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
    <div className="bg-white w-[450px] rounded-lg p-6 shadow-lg relative">
      <button onClick={handleCloseSummary} className="absolute top-2 right-2 text-xl">✕</button>
      
      <h2 className="text-xl font-bold mb-4 text-center">🧾 Order Summary</h2>
      
      <div className="space-y-3">
        {/* <p><b>👤 Name:</b> {selectedOrder.customerName || selectedOrder.name || "N/A"}</p>
         */}
        {/* Try different possible field names for phone/contact */}
        <p><b>📞 Phone:</b> 
          {selectedOrder.contact || 
           selectedOrder.phone || 
           selectedOrder.customer?.contact || 
           selectedOrder.customer?.phone || 
           "N/A"}
        </p>
        
        {/* Try different possible field names for address */}
        <p><b>📍 Address:</b> 
          {selectedOrder.address || 
           selectedOrder.customer?.address || 
           selectedOrder.customerAddress || 
           "N/A"}
        </p>
        
        <p><b>📧 Email:</b> {selectedOrder.email || selectedOrder.customer?.email || "N/A"}</p>
        <p><b>💰 Total:</b> ₹{selectedOrder.total || "0"}</p>
        <p><b>📅 Date:</b> {selectedOrder.date || "N/A"}</p>
        
        {/* Status with conditional styling */}
        <p><b>Status:</b> 
          <span className={`ml-2 px-2 py-1 rounded text-sm ${
            (selectedOrder.status === 'Confirmed' || selectedOrder.actions?.includes('Confirmed')) 
              ? 'bg-green-100 text-green-800' 
              : (selectedOrder.status === 'Declined' || selectedOrder.actions?.includes('Declined'))
                ? 'bg-red-100 text-red-800'
                : 'bg-yellow-100 text-yellow-800'
          }`}>
            {selectedOrder.status || 
             (selectedOrder.actions?.includes('Confirmed') ? 'Confirmed' : 
              selectedOrder.actions?.includes('Declined') ? 'Declined' : 'Pending')}
          </span>
        </p>
      </div>

      <button
        onClick={handleCloseSummary}
        className="bg-green-600 text-white w-full mt-4 py-2 rounded hover:bg-green-700"
      >
        Close
      </button>
    </div>
  </div>
)}
      {/* ------------------ KOT DECLINED MESSAGE POPUP ------------------ */}
      {kotMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[400px] relative">

            <button
              onClick={() => {
                setKotMessage(null);
                localStorage.removeItem("customerNotification");
              }}
              className="absolute top-2 right-2 text-xl"
            >
              ✕
            </button>

            <h2 className="text-lg font-bold text-red-600 mb-3">
              ⚠ Order Declined by Kitchen Staff
            </h2>

            <p className="mb-2">{kotMessage.message}</p>
            <p className="text-sm text-gray-500">📅 {kotMessage.date}</p>

          </div>
        </div>
      )}

      <ToastContainer position="top-center" autoClose={1500} />

    </div>
  );
}

export default ManagerOrderList;