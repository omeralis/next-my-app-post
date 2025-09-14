"use client";

import { loginAction, LoginResult } from "@/actions/auth";
import { LoginForm, loginSchema } from "@/schemas/auth";
import { useUserStore } from "@/store/user-store";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";

export default function LoginFormComponent() {
    function useHasHydrated() {
      const [hydrated, setHydrated] = useState(false);
      useEffect(() => setHydrated(true), []);
      return hydrated;
    }
  
    const hydrated = useHasHydrated();

  const setName = useUserStore((s) => s.setName);
  const router = useRouter();
  const params = useSearchParams();
  const m = params.get("m");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  const [apiError, setApiError] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: LoginForm) => {
    setApiError("");
    startTransition(async () => {
      const result: LoginResult = await loginAction(data);

      if (!result.success) {
        setApiError(result.message || "Login failed");
        return;
      }

      if (result.name) setName(result.name);

      router.push("/admin/products");
    });
  };

  let message = "";
  if (m === "unauth") message = "⚠️ Please login first.";
  if (m === "expired") message = "⏰ Session expired, login again.";
  if (m === "badtoken") message = "❌ Invalid session token.";

    if (!hydrated) {
    return (
      <aside className="p-4 border-r min-w-56">
        <div className="text-sm text-gray-500">Loading…</div>
      </aside>
    );
  }
  
  return (
    <div className="flex flex-col items-center">
      {message && <p className="text-red-500">{message}</p>}
      {apiError && <p className="text-red-500">{apiError}</p>}
      {/* هنا الفورم تبع تسجيل الدخول */}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        <div>
          <label className="block mb-1 text-gray-700">Email</label>
          <input
            type="email"
            className="border border-gray-700 p-2 w-full"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-600 text-sm">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block mb-1 text-gray-700">Password</label>
          <input
            className="border p-2 border-gray-700 w-full text-gray-700"
            type="password"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-600 text-sm">{errors.password.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={!isValid || isPending}
          className={`text-white px-4 py-2 rounded w-full ${isPending ? "bg-gray-400 " : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {isPending ? "Submitting..." : "Submit"}
        </button>
      </form>

      <div className="mt-4">
        <h2 className="text-lg text-gray-700 font-semibold">
          Don't have an account?
        </h2>

        <Link href="/Users/register" className="text-blue-600 hover:underline">
          <p className="text-gray-600">Sign up now to get started!</p>
        </Link>
      </div>
    </div>
  );
}
