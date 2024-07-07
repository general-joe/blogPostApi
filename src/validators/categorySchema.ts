import { z } from "zod";
export const CategorySchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(1, "Name is required"),
  description: z.string().optional(),
});

// Export the type for inference
export type CategoryRequestDto = z.infer<typeof CategorySchema>;
