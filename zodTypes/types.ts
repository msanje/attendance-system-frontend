import * as z from "zod";

export const User = z.object({
  email: z.string(),
  password: z.string(),
});
