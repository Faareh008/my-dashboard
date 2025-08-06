'use client';

import { useState } from 'react';

interface Order {
  id: number;
  customer: string;
  amount: number;
  status: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([
    { id: 1, customer: 'Faareh Ishaq', amount: 3500, status: 'Pending' },
    { id: 2, customer: 'Hamza Ali', amount: 7200, status: 'Shipped' },
  ]);

  const handleAddOrder = () => {
    const newOrder: Order = {
      id: orders.length + 1,
      customer: `Customer ${orders.length + 1}`,
      amount: 1000 + orders.length * 500,
      status: 'Pending',
    };
    setOrders([...orders, newOrder]);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4"
        onClick={handleAddOrder}
      >
        ➕ Add Order
      </button>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t">
                <td className="px-4 py-2">{order.id}</td>
                <td className="px-4 py-2">{order.customer}</td>
                <td className="px-4 py-2">Rs {order.amount}</td>
                <td className="px-4 py-2">{order.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
