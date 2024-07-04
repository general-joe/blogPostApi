import { z } from "zod";

export const data = {
  title: "",
  description: "",
  publish: false,
  userId: "",
  categoryId: "",
  channelId: "",
  reason: "",
};

export const post_schema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  publish: z.boolean().optional(),
  userId: z.string(),
  categoryId: z.string(),
  channelId: z.string(),
  reason: z.string().optional(),
});
