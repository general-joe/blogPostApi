import { z } from "zod";

// Enum for Status
const Status = z.enum(["ACTIVE", "BLOCKED", "INACTIVE", "REMOVED"]);

export const UserSchema = z.object({
  first_name: z
    .string({ required_error: "First name is required" })
    .trim()
    .min(1, "First name is required"),
  last_name: z
    .string({ required_error: "Last name is required" })
    .trim()
    .min(1, "Last name is required"),
  nickname: z.string().optional(),
  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email address"),
  password: z
    .string({ required_error: "Password is required" })
    .min(8, "Password must be at least 8 characters long"),
  description: z.string().optional(),
  status: Status.optional(),
  photoUrl: z.string().optional(),
  photoKey: z.string().optional(),
});

export type UserRequestDto = z.infer<typeof UserSchema>;
