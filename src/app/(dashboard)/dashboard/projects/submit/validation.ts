import { z } from "zod";

export const submitPostSchema = z.object({
  title: z.string().min(1).max(100),
  content: z.string().min(1).max(1000),
  position: z.string().min(1).max(100),
});

export type SubmitPostValidation = z.infer<typeof submitPostSchema>;
