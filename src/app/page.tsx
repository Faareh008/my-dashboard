"use client";

import { useState } from "react";
import NewOrderForm from "../../components/NewOrderForm";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [orders, setOrders] = useState([
    { id: 1, customer: "Ayan", total: "5000", status: "Pending" },
    { id: 2, customer: "Zoya", total: "8000", status: "Delivered" },
  ]);

  const handleAddOrder = (order: any) => {
    setOrders((prev) => [order, ...prev]);
  };

  const data = [
    { name: "Jan", sales: 4000 },
    { name: "Feb", sales: 3000 },
    { name: "Mar", sales: 5000 },
    { name: "Apr", sales: 7000 },
    { name: "May", sales: 6000 },
    { name: "Jun", sales: 8000 },
  ];

  return (
    <main className="flex flex-col md:flex-row min-h-screen bg-gray-50">

      <div className="md:ml-64 flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
        <h1 className="text-2xl md:text-3xl font-bold mb-4">Welcome, Faareh Ishaq</h1>

        <section className="mb-8">
          <h2 className="text-lg md:text-xl font-semibold mb-2">📊 Monthly Sales</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#4F46E5" />
            </BarChart>
          </ResponsiveContainer>
        </section>

        <NewOrderForm onAddOrder={handleAddOrder} />

        <section className="mt-8">
          <h2 className="text-lg md:text-xl font-semibold mb-2">📋 Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse bg-white rounded shadow">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-4 py-2 text-left">Order ID</th>
                  <th className="border px-4 py-2 text-left">Customer</th>
                  <th className="border px-4 py-2 text-left">Total (Rs)</th>
                  <th className="border px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="text-center py-4 text-gray-500 border"
                    >
                      No orders yet. Add some using the form above.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id}>
                      <td className="border px-4 py-2">{order.id}</td>
                      <td className="border px-4 py-2">{order.customer}</td>
                      <td className="border px-4 py-2">{order.total}</td>
                      <td className="border px-4 py-2">{order.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
