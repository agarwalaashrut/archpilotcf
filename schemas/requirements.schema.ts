import { z } from "zod";

export const RequirementsSchema = z.object({
  domain: z.string(),
  scale: z.enum(["low", "medium", "high"]),
  latency: z.enum(["low", "normal"]),
  realtime: z.boolean(),
  security: z.array(z.string()),
  unknowns: z.array(z.string())
});

export type Requirements = z.infer<typeof RequirementsSchema>;
 