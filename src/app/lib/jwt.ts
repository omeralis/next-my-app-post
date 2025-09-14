// src/lib/jwt.ts
import { SignJWT, jwtVerify } from "jose";
import { jwtPayloadSchema, JWTPayload } from "@/schemas/jwt";

function getSecret() {
  const raw = process.env.JWT_SECRET;
  if (!raw) {
    throw new Error("JWT_SECRET is not set in .env");
  }
  return new TextEncoder().encode(raw);
}

type BasePayload = Omit<JWTPayload, "iat" | "exp">;

export async function signJwt(payload: BasePayload, expiresIn: string | number = "7d") {
  const secret = getSecret();
  return await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(secret);
}

export async function verifyJwt(token: string): Promise<JWTPayload | null> {
  try {
    const secret = getSecret();
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    const parsed = jwtPayloadSchema.safeParse(payload);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
