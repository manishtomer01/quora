import { z } from "zod";

export const userSchema = z.object({
  UserName: z.string().min(3, "UserName is required"),
  EmailID: z.string().email("Invalid email address"),
  Password: z.string().min(6, "Password must be at least 6 characters long"),
});
