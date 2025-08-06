import { NextResponse } from "next/server";

export async function GET() {
  const data = {
    sales: 500,
    orders: 120,
    visitors: 950,
    revenue: "Rs 150,000"
  };

  return NextResponse.json(data);
}
