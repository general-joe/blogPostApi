import { z } from "zod";

// Define the enum for type
const ReactionType = z.enum(["LIKES", "DISLIKES"]);

// Define the schema for the reaction model
export const ReactionSchema = z.object({
  type: ReactionType, // Allow null because it's optional in the Prisma model
  userId: z.string().trim().nullable(),
  postId: z.string().trim(),
  commentId: z.string().nullable().optional(),
});

export type RequestDto = z.infer<typeof ReactionSchema>;
