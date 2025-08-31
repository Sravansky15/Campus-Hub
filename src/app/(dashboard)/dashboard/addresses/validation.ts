import { z } from "zod";

export const addressValidation = z.object({
  street: z.string(),
  city: z.string(),
  state: z.string(),
  zipCode: z.string(),
});

export type AddressValidation = z.infer<typeof addressValidation>;
