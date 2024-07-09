import { z } from "zod";

// Define the enum for type
const ReactionType = z.enum(["LIKES", "DISLIKES"]);

// Define the schema for the reaction model
const ReactionSchema = z.object({
  id: z.string().uuid(),
  type: ReactionType.nullable(), // Allow null because it's optional in the Prisma model
  userId: z.string(),
  postId: z.string(),
  commentId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type RequestDto = z.infer<typeof ReactionSchema>;
