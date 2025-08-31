import { z } from "zod";

export const submitProductValidation = z.object({
  name: z.string().min(3).max(50),
  description: z.string().min(3).max(50),
  category: z.string().min(3).max(50),
  image: z.string().min(3).max(50).url(),
  summary: z.string().min(3).max(50),
  addressId: z.string().min(3).max(50),
});

export type SubmitProductValidation = z.infer<typeof submitProductValidation>;
