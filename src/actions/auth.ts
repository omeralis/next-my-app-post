"use server";

import { cookies } from "next/headers";
 import { loginSchema } from "@/schemas/auth";

export type LoginResult = {
    success: boolean;
    message?: string;
    name?: string | null;
};

const API_URL = process.env.API_URL || "http://localhost:3000";

export async function loginAction(input: unknown): Promise<LoginResult> {
    const parsed = loginSchema.safeParse(input);
    if (!parsed.success) {
        return { success: false, message: parsed.error.issues[0]?.message || "Invalid data" };
    }
    const { email, password } = parsed.data;

    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
            cache: "no-store",
        });

        if (!res.ok) {
            let msg = "Login failed";
            try {
                const j = await res.json();
                msg = j?.message || msg;
            } catch { }
            return { success: false, message: msg };
        }

        const data = await res.json();
        console.log("Login data:", data);
        const ttlSec = 60 * 60 * 24 * 7;
        (await cookies()).set("auth", data?.token, {
            httpOnly: true,
             secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: ttlSec,
        });

        const name = data?.user?.name ?? null;

        return { success: true, name };
    } catch (err) {
        return { success: false, message: "Server error, try again." };
    }
}
