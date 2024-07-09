import { nullable, z } from "zod";

// Define the enum for type
const ReactionType = z.enum(["LIKES", "DISLIKES"]);

// Define the schema for the reaction model
export const ReactionSchema = z.object({
  type: ReactionType, // Allow null because it's optional in the Prisma model
  userId: z.string().trim().nullable(),
  postId: z.string().trim().nullable(),
  commentId: z.string().trim().nullable(),
});

export type RequestDto = z.infer<typeof ReactionSchema>;
