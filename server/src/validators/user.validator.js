import { z } from "zod";

export const changePasswordSchemaValidation = z.object({
    currentPassword: z.string().min(1, { message: "Current password is required" }),
    newPassword: z.string().min(8, { message: "New password must be at least 8 characters" })
}).refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different",
    path: ["newPassword"]
});

export const updateProfileSchemaValidation = z.object({
    name: z.string().trim().min(3).max(20)
}).strict();

export const profileIdSchemaValidation = z.object({
    id: z.string().regex(/^[a-f\d]{24}$/i, "Invalid user ID")
});

export const searchUserSchemaValidation = z.object({
    query: z.string().trim().min(1).max(50)
});
