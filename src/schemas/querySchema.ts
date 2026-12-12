import { z } from "zod";

export const querySchema = z.object({
  searchTerm: z.string().trim().refine(
    (value) => value.length === 0 || value.length >= 2,
    {
      message: "Ingresá al menos 2 caracteres",
    }
  ),

  currency: z.enum(["usd", "eur", "ars"]),
});