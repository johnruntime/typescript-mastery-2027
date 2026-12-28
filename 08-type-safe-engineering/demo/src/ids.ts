import { z } from "zod";

export const userIdSchema = z
  .string()
  .regex(/^u_[a-z0-9]+$/)
  .brand<"UserId">();
export const orderIdSchema = z
  .string()
  .regex(/^o_[a-z0-9]+$/)
  .brand<"OrderId">();
export type UserId = z.infer<typeof userIdSchema>;
export type OrderId = z.infer<typeof orderIdSchema>;
