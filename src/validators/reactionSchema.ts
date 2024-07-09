<<<<<<< HEAD
import { z } from "zod";
=======
import { nullable, z } from 'zod';
>>>>>>> 26d70ac75e3d72aa178d6fd4a9d29868b5fde964

// Define the enum for type
const ReactionType = z.enum(["LIKES", "DISLIKES"]);

// Define the schema for the reaction model
export const ReactionSchema = z.object({
  type: ReactionType, // Allow null because it's optional in the Prisma model
  userId: z.string(),
  postId: z.string(),
  commentId: z.string().nullable(),
});

export type RequestDto = z.infer<typeof ReactionSchema>;
