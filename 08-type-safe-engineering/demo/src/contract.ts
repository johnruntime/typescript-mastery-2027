// The single source of truth shared by server and client.
import { z } from "zod";
import { userIdSchema } from "./ids.ts";

export const userSchema = z.object({
  id: userIdSchema,
  name: z.string().min(1),
  // Dates travel as text. Say so in the contract.
  createdAt: z.iso.datetime(),
});

export const contract = {
  createUser: {
    method: "POST",
    path: "/users",
    input: z.strictObject({ name: z.string().trim().min(1).max(50) }),
    output: userSchema,
  },
  getUser: {
    method: "POST",
    path: "/users/get",
    input: z.strictObject({ id: userIdSchema }),
    output: userSchema,
  },
} as const;

export type Contract = typeof contract;
export type User = z.infer<typeof userSchema>;
