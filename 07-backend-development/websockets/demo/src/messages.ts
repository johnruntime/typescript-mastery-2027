import { z } from "zod";

export const clientMessage = z.discriminatedUnion("type", [
  z.strictObject({ type: z.literal("join"), room: z.string().min(1).max(30) }),
  z.strictObject({ type: z.literal("say"), text: z.string().min(1).max(500) }),
]);
export type ClientMessage = z.infer<typeof clientMessage>;

export type ServerMessage =
  | { type: "joined"; room: string }
  | { type: "said"; from: string; text: string }
  | { type: "error"; message: string };
