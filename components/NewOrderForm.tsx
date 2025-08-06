"use client";

import { useState } from "react";

export default function NewOrderForm({ onAddOrder }: any) {
  const [customer, setCustomer] = useState("");
  const [total, setTotal] = useState("");
  const [status, setStatus] = useState("Pending");
  const [error, setError] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!customer || !total) {
      setError("All fields are required.");
      return;
    }

    const newOrder = {
      id: Date.now(),
      customer,
      total,
      status,
    };

    onAddOrder(newOrder);

    // Reset form
    setCustomer("");
    setTotal("");
    setStatus("Pending");
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md mb-6 w-full md:max-w-lg space-y-4"
    >
      <h2 className="text-lg md:text-xl font-semibold">➕ Add New Order</h2>

      {error && <p className="text-red-500">{error}</p>}

      <input
        type="text"
        placeholder="Customer Name"
        value={customer}
        onChange={(e) => setCustomer(e.target.value)}
        className="w-full border border-gray-300 p-2 rounded"
      />
      <input
        type="number"
        placeholder="Total Amount (Rs)"
        value={total}
        onChange={(e) => setTotal(e.target.value)}
        className="w-full border border-gray-300 p-2 rounded"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full border border-gray-300 p-2 rounded"
      >
        <option>Pending</option>
        <option>Delivered</option>
        <option>Cancelled</option>
      </select>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Add Order
      </button>
    </form>
  );
}
