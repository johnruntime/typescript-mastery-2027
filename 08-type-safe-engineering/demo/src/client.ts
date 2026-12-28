import type { z } from "zod";
import { contract, type Contract } from "./contract.ts";
import { err, ok, type Result } from "./result.ts";

export type ApiFailure =
  { kind: "network" } | { kind: "http"; status: number } | { kind: "invalid_response" };

export function createClient(baseUrl: string, send: (request: Request) => Promise<Response>) {
  return async function call<K extends keyof Contract>(
    name: K,
    input: z.input<Contract[K]["input"]>,
  ): Promise<Result<z.output<Contract[K]["output"]>, ApiFailure>> {
    const { method, path, output } = contract[name];
    let response: Response;
    try {
      response = await send(
        new Request(new URL(path, baseUrl), {
          method,
          headers: { "content-type": "application/json" },
          body: JSON.stringify(input),
        }),
      );
    } catch {
      return err({ kind: "network" });
    }
    if (!response.ok) return err({ kind: "http", status: response.status });

    // The server may be a different version from this client, so check what arrived.
    const body: unknown = await response.json().catch(() => undefined);
    const parsed = output.safeParse(body);
    if (!parsed.success) return err({ kind: "invalid_response" });
    return ok(parsed.data as z.output<Contract[K]["output"]>);
  };
}
