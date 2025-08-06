"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const navItems = [
  { name: "Home", path: "/", icon: "🏠" },
  { name: "Overview", path: "/overview", icon: "📊" },
  { name: "Orders", path: "/orders", icon: "📦" },
  { name: "Reports", path: "/reports", icon: "📈" },
  { name: "Settings", path: "/settings", icon: "⚙️" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 h-screen bg-white shadow-md border-r p-4 fixed top-0 left-0 flex flex-col z-10">
      <h1 className="text-xl font-bold mb-8 flex items-center gap-2">
        📊 My Dashboard
      </h1>
      <nav className="flex flex-col space-y-3">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-100 ${
              pathname === item.path ? "bg-gray-200 font-semibold" : ""
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

// Add to bottom of sidebar
<button
  onClick={() => signOut()}
  className="mt-4 bg-red-500 text-white px-4 py-2 rounded w-full"
>
  Sign Out
</button>
