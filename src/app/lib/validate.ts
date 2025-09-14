import { ZodSchema } from "zod";

export function validate<T>(schema: ZodSchema<T>, data: unknown) {
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    const errors = parsed.error.flatten();
    // Flatten to a front-end friendly object
    return { ok: false as const, errors };
  }
  return { ok: true as const, data: parsed.data };
}