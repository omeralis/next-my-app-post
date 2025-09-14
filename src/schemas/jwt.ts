// src/schemas/jwt.ts
import { z } from "zod";

export const jwtPayloadSchema = z.object({
  sub: z.string(),               // أو uuid() لو عندك UUID
  email: z.string().email(),
  name: z.string(),
  iat: z.number(),               // يصدرها jose تلقائياً عند التوقيع
  exp: z.number(),               // يصدرها jose أيضاً
});

export type JWTPayload = z.infer<typeof jwtPayloadSchema>;
