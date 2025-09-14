// src/app/api/auth/register/route.ts
import { NextResponse } from "next/server";
import { userSchema } from "@/schemas/user";
import bcrypt from "bcryptjs";
import { prisma } from "@/app/lib/prisma";
import { signJwt } from "@/app/lib/jwt";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = userSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { message: "Validation failed", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, age, password } = parsed.data;

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) {
      return NextResponse.json({ message: "Email already registered" }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, age: age ?? null, passwordHash },
      select: { id: true, name: true, email: true, age: true, createdAt: true },
    });

    const token = await signJwt({ sub: user.id, email: user.email, name: user.name });

    // ⬇️ جهّز الرد ثم اضبط الكوكيز عليه
    const res = NextResponse.json(
      { message: "Registered successfully", user },
      { status: 201 }
    );
    res.cookies.set("auth", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err: any) {
    // Debug مفيد في التطوير
    console.error("REGISTER_ERROR:", err?.message || err);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
