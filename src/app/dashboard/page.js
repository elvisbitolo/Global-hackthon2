"use client";

import { useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import { UserContext } from "./layout";

export default function DashboardPage() {
  const { user, role, loading } = useContext(UserContext);
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.push("/auth/login");
      return;
    }

    switch (role) {
      case "farmer":
        router.replace("/dashboard/farmer");
        break;
      case "buyer":
        router.replace("/dashboard/buyer");
        break;
      case "admin":
        router.replace("/dashboard/admin");
        break;
        default:
          router.replace("/dashboard");
    }
  }, [user, role, loading, router]);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-500 text-sm">Redirecting to your dashboard...</p>
      </div>
    </div>
  );
}
