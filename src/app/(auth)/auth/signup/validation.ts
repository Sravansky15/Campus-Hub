import { z } from "zod";

export const signupValidation = z.object({
  email: z.string().email(),
  name: z.string().min(3).max(50),
  password: z
    .string()
    .min(6)
    .max(12)
    .regex(/[a-zA-Z0-9]/),
});

export type SignupValidation = z.infer<typeof signupValidation>;
