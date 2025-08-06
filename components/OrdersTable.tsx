"use client";

import { useEffect, useState } from "react";

export default function OrdersTable() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
  fetch("/api/data/orders")
    .then((res) => res.json())
    .then((data) => setOrders(data));
}, []);


  return (
    <div className="bg-white p-4 rounded-lg shadow-lg w-full overflow-x-auto">
      <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-gray-200 text-left">
            <th className="py-2 px-4">Order ID</th>
            <th className="py-2 px-4">Customer</th>
            <th className="py-2 px-4">Total (Rs)</th>
            <th className="py-2 px-4">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b">
              <td className="py-2 px-4">{order.id}</td>
              <td className="py-2 px-4">{order.customer}</td>
              <td className="py-2 px-4">{order.total}</td>
              <td className="py-2 px-4">{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
