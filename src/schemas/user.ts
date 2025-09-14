// src/schemas/user.ts
import { z } from "zod";

export const userSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email"),
    age: z.number().int().min(18, "Must be 18+").max(120).optional(),
    password: z.string().min(6, "Min 6 chars"),
    confirmPassword: z.string(),
    terms: z
        .boolean()
        .refine(v => v === true, { message: "You must accept terms" }),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});

export type UserForm = z.infer<typeof userSchema>;