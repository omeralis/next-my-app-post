import { NextResponse } from "next/server";
import { loginSchema } from "@/schemas/auth";
import bcrypt from "bcryptjs";
import { prisma } from "@/app/lib/prisma";
import { signJwt } from "@/app/lib/jwt";
 
export async function POST(req: Request) {
  const body = await req.json();
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Validation failed", errors: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
  }

  const token = await signJwt({ sub: user.id, email: user.email, name: user.name });
    console.log('Generated JWT token:', token);


  return NextResponse.json({
    message: "Logged in",
    user: { id: user.id, name: user.name, email: user.email, age: user.age, createdAt: user.createdAt },
    token,
  });
}
