import { z } from "zod";

export const data = {
  name: "",
  description: "",
};

export const channel_schema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
});
