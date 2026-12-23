import { z } from "zod";

export const registerSchemaValidation = z.object({
    name: z.string().min(3, { message: "Name must contain at least 3 characters" }).max(20, "Name must be at most 20 characters"),
    email: z.string().email({ message: "Invalid email" }).toLowerCase(),
    password: z.string().min(8, { message: "Password must contain at least 8 characters" }).max(20, "Password must be at most 20 characters")
});

export const loginSchemaValidation = z.object({
    email: z.string().email({ message: "Invalid email" }).toLowerCase(),
    password: z.string().min(1, { message: "Password is required" })
});

export const refreshTokenSchemaValidation = z.object({
    refreshToken: z.string().min(1, { message: "Refresh token is required" })
});