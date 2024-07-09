import { nullable, z } from 'zod';

// Define the enum for type
const ReactionType = z.enum(['LIKES', 'DISLIKES']);

// Define the schema for the reaction model
export const ReactionSchema = z.object({
  type: ReactionType, // Allow null because it's optional in the Prisma model
  userId: z.string(),
  postId: z.string(),
  commentId: z.string().nullable(),
});

export type RequestDto = z.infer<typeof ReactionSchema>;