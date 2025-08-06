'use client';

import { useSession } from 'next-auth/react';

export default function OverviewPage() {
  const { data: session } = useSession();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Overview</h1>
      <p>Welcome, {session?.user?.name || 'Guest'}!</p>
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-white shadow rounded p-6">📦 Total Orders: 120</div>
        <div className="bg-white shadow rounded p-6">💰 Total Revenue: Rs 150,000</div>
        <div className="bg-white shadow rounded p-6">👥 Visitors: 950</div>
        <div className="bg-white shadow rounded p-6">📈 Sales: 500</div>
      </div>
    </div>
  );
}
