"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export default function LogoutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    startTransition(() => router.replace("/Users/login"));
  };

  return (
    <button
      onClick={handleLogout}
      disabled={isPending}
      className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-gray-800"
    >
      {isPending ? "Logging out..." : "Logout"}
    </button>
  );
}
