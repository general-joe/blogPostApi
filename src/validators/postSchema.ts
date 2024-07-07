import { z } from "zod";

export const PostSchema = z.object({
  title: z
    .string({ required_error: "Title is required" })
    .trim()
    .min(1, "Title is required"),
  description: z
    .string({ required_error: "Description is required" })
    .trim()
    .min(1, "Description is required"),
  publish: z.boolean().optional(),
  userId: z
    .string({ required_error: "User is required" })
    .trim()
    .min(1, "User is required"),
  categoryId: z
    .string({ required_error: "Category is required" })
    .trim()
    .min(1, "Category is required"),
  channelId: z.string().optional(),
  reason: z.string().optional(),
  attachmentUrl: z.string().optional(),
  attachmentKey: z.string().optional(),
});

export type PostRequestDto = z.infer<typeof PostSchema>;
