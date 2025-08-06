'use client';

export default function ReportsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Reports</h1>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-white shadow p-6 rounded">
          <h2 className="text-lg font-semibold mb-2">Monthly Summary</h2>
          <p>Revenue increased by 12% this month.</p>
        </div>
        <div className="bg-white shadow p-6 rounded">
          <h2 className="text-lg font-semibold mb-2">Top Performing Products</h2>
          <ul className="list-disc ml-5">
            <li>Customized Keychains</li>
            <li>Handmade Cup Mats</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
