import { z } from "zod";

export const data = {
  title: "",
  description: "",
  publish: Boolean,
  userId: "",
  categoryId: "",
  channerlId: "",
  reason: "",
};

export const post_schema = z.object({
  title: z.string(),
  description: z.string(),
  publish: z.boolean(),
  userId: z.string(),
  categoryId: z.string(),
  channelid: z.string(),
  reason: z.string(),
});
