"use server";

import { userSchema } from "@/schemas/user";
import { cookies } from "next/headers";

export type RegisterResult = {
    success: boolean;
    message?: string;
};

const API_URL = process.env.API_URL || "http://localhost:3000";

export async function registerAction(input: unknown): Promise<RegisterResult> {
    const parsed = userSchema.safeParse(input);
    if (!parsed.success) {
        return { success: false, message: parsed.error.issues[0]?.message || "Invalid data" };
    }
    input = parsed.data;

    try {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(input),
            cache: "no-store",
        });

        if (!res.ok) {
            let msg = "Registration failed";
            try {
                const j = await res.json();
                msg = j?.message || msg;
            } catch { }
            return { success: false, message: msg };
        }

        return { success: true };
    } catch (err) {
        return { success: false, message: "Server error, try again." };
    }
}