// src/app/login/page.tsx

"use client";

import { signIn } from "next-auth/react";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session) {
      router.push("/overview");
    }
  }, [session]);

  return (
    <div className="h-screen flex items-center justify-center flex-col">
      <h1 className="text-2xl font-bold mb-6">Login to Dashboard</h1>
      <button
        onClick={() => signIn("google")}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Sign in with Google
      </button>
    </div>
  );
}
