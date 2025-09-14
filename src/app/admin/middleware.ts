import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { jwtPayloadSchema } from "@/schemas/jwt";

const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export async function middleware(req: NextRequest) {
  const cookieToken = req.cookies.get("auth")?.value || null;
  const auth = req.headers.get("authorization") || "";
  console.log("Middleware auth header:", auth);
  const headerToken = auth.toLowerCase().startsWith("bearer ")
    ? auth.slice(7).trim()
    : null;
    console.log("Middleware headerToken:", headerToken);
  const token = cookieToken || headerToken;

  console.log("Middleware token:", token);
  if (!token) return NextResponse.redirect(new URL("/users/login?m=unauth", req.url));

  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    const parsed = jwtPayloadSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.redirect(new URL("/users/login?m=badtoken", req.url));
    }
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/users/login?m=expired", req.url));
  }
}

export const config = { matcher: ["/admin/:path*"] };
