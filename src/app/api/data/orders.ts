import { NextResponse } from "next/server";

export async function GET() {
  const orders = [
    { id: 1, customer: "Hamza", total: 3500, status: "Delivered" },
    { id: 2, customer: "Zainab", total: 4200, status: "Pending" },
    { id: 3, customer: "Saad", total: 2800, status: "Cancelled" },
    { id: 4, customer: "Abeera", total: 5100, status: "Delivered" },
  ];

  return NextResponse.json(orders);
}
