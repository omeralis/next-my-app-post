"use client";

import { registerAction, RegisterResult } from "@/actions/user";
import { UserForm, userSchema } from "@/schemas/user";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";

export default function UserFormComponent() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
    watch,
  } = useForm<UserForm>({
    resolver: zodResolver(userSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      age: undefined,
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const [apiError, setApiError] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: UserForm) => {
    setApiError("");
    console.log("valid data >", data);
    startTransition(async () => {
      const result: RegisterResult = await registerAction(data);
      if (!result) {
        setApiError("Registration failed");
        return;
      }
      reset();
      alert("Registration successful!");
    });
  };
  const pwd = watch("password");

  const pwdStrength = useMemo(() => {
    if (!pwd)
      return {
        score: 0 as 0 | 1 | 2 | 3 | 4,
        label: "",
        barClass: "bg-gray-300",
        percent: 0,
      };

    let s = 0;
    if (pwd.length >= 6) s++;
    if (/[A-Z]/.test(pwd)) s++;
    if (/[0-9]/.test(pwd)) s++;
    if (/[^A-Za-z0-9]/.test(pwd)) s++;

    const score = Math.min(s, 4) as 0 | 1 | 2 | 3 | 4;

    const levels: ReadonlyArray<{
      label: string;
      barClass: string;
      percent: number;
    }> = [
      { label: "Too short", barClass: "bg-red-500", percent: 10 },
      { label: "Weak", barClass: "bg-red-500", percent: 25 },
      { label: "Medium", barClass: "bg-yellow-500", percent: 50 },
      { label: "Strong", barClass: "bg-green-500", percent: 75 },
      { label: "Very Strong", barClass: "bg-blue-600", percent: 100 },
    ];

    return { score, ...levels[score] };
  }, [pwd]);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
        <div>
          <label className="block text-gray-700 mb-1">Name</label>
          <input
            className="border text-gray-700 p-2 w-full"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-red-600 text-sm">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            className="border text-gray-700 p-2 w-full"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-600 text-sm">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Age (optional)</label>
          <input
            className="border p-2 w-full text-gray-700"
            type="number"
            {...register("age", {
              valueAsNumber: true,
              setValueAs: (v) =>
                v === "" || v === null ? undefined : Number(v),
            })}
          />
          {errors.age && (
            <p className="text-red-600 text-sm">{errors.age.message}</p>
          )}
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Password</label>
          <input
            className="border text-gray-700 p-2 w-full"
            type="password"
            {...register("password")}
          />
          {pwd && (
            <div className="mt-2">
              <div className="h-2 w-full bg-gray-200 rounded">
                <div
                  className={`h-2 rounded ${pwdStrength.barClass}`}
                  style={{ width: `${pwdStrength.percent}%` }}
                />
              </div>
              <p className="text-sm mt-1">{pwdStrength.label}</p>
            </div>
          )}
          {errors.password && (
            <p className="text-red-600 text-sm">{errors.password.message}</p>
          )}
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Confirm Password</label>
          <input
            className="border p-2 w-full text-gray-700"
            type="password"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <p className="text-red-600 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <label className="flex items-center gap-2 text-gray-700">
          <input
            type="checkbox"
            className="h-4 w-4 text-gray-700"
            {...register("terms")}
          />
          <span>I accept the terms</span>
        </label>
        {errors.terms && (
          <p className="text-red-600 text-sm">{errors.terms.message}</p>
        )}

        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="bg-black text-white px-4 py-2 rounded max-w-full w-full"
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>

      <div className="mt-4">
        <h2 className="text-lg text-gray-700 font-semibold">
          Already have an account?
        </h2>

        <Link
          href="/Users/login"
          className="text-blue-600 hover:underline w-full text-center"
        >
          <p className="text-emerald-950"> Login </p>
        </Link>
      </div>
    </>
  );
}
