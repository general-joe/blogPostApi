import { z } from "zod";

export const channel_schema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(1, "Name is required"),
  description: z.string().optional(),
});

export type channelRequestDto = z.infer<typeof channel_schema>;
