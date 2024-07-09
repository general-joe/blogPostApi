<<<<<<< HEAD
import { nullable, z } from "zod";
=======
import { z } from 'zod';
>>>>>>> fedb45e4525fb1080d035dc935f4dc48faca7201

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
