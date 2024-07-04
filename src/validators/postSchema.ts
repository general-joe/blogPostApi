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
  title: z.string(),
  description: z.string(),
  publish: z.boolean(),
  userId: z.string(),
  categoryId: z.string(),
  channelId: z.string(),
  reason: z.string(),
});


