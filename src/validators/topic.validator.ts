import { z } from "zod";

export const topicSchema = z.object({
  UserID: z.number().int().positive("UserID must be a positive integer"),
  Name: z.string().min(1, "Name is required"),
  Slug: z.string().min(1, "Slug is required"),
});
