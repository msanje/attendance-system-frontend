import * as z from "zod";

// TODO: Verify whether this works as intended
const Role = z.literal(["student", "teacher"]);

export const UserSchema = z.object({
  email: z.string(),
  password: z.string(),
  role: Role,
});

export type User = z.infer<typeof UserSchema>;
