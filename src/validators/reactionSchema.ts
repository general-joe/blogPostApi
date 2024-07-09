import { nullable, z } from 'zod';

// Define the enum for type
const ReactionType = z.enum(['LIKES', 'DISLIKES']);

// Define the schema for the reaction model
export const ReactionSchema = z.object({
  type: ReactionType, // Allow null because it's optional in the Prisma model
  userId: z.string().nullable(),
  postId: z.string().nullable(),
  commentId: z.string().nullable(),
});

export type RequestDto = z.infer<typeof ReactionSchema>;