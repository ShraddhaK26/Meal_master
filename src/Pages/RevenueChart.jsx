/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

function RevenueChart() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(stored);
  }, []);

  const revenueByDate = orders.reduce((acc, order) => {
    const date = order.date.split("T")[0];
    acc[date] = (acc[date] || 0) + order.total;
    return acc;
  }, {});

  const labels = Object.keys(revenueByDate);
  const values = Object.values(revenueByDate);

  const barData = {
    labels,
    datasets: [
      {
        label: "Daily Revenue (₹)",
        data: values,
        backgroundColor: "#87CEEB", // Sky Blue
      },
    ],
  };

  const pieData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: ["#FF69B4", "#87CEEB", "#FF69B4", "#87CEEB"], // Pink + Sky Blue
      },
    ],
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-4">
        📊 Revenue Report
      </h1>

      {/* 👉 SMALLER CHARTS */}
      <div className="flex justify-center gap-6 flex-wrap">
        <div className="w-[35%] min-w-[250px]">
          <h2 className="text-center font-semibold">Bar Chart</h2>
          <Bar data={barData} />
        </div>

        <div className="w-[35%] min-w-[250px]">
          <h2 className="text-center font-semibold">Pie Chart</h2>
          <Pie
            data={pieData}
            options={{
              plugins: {
                legend: { display: false }, // ❌ No legend
              },
            }}
          />
        </div>
      </div>

      <button
        onClick={() => window.history.back()}
        className="bg-gray-600 text-white px-4 py-2 mt-6 rounded"
      >
        🔙 Back
      </button>
    </div>
  );
}

export default RevenueChart;
