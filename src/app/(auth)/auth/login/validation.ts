import { z } from "zod";

export const loginValidation = z.object({
  email: z.string().email(),
  password: z.string(),
});

export type LoginValidation = z.infer<typeof loginValidation>;
