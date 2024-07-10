import { z } from "zod";
export const commentSchema = z.object({
  description: z
    .string({ required_error: "Description is required" })
    .trim()
    .min(1, "Description is required"),
    postId: z.string().optional(),
    userId: z.string().optional(),
    commentId: z.string().optional()
});

export type commentRequestDto = z.infer<typeof commentSchema>;
