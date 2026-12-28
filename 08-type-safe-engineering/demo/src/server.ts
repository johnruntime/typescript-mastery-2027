import type { z } from "zod";
import { contract, type Contract } from "./contract.ts";

type Handlers = {
  [K in keyof Contract]: (
    input: z.output<Contract[K]["input"]>,
  ) => Promise<z.input<Contract[K]["output"]> | null>;
};

const json = (body: unknown, status = 200) => Response.json(body, { status });

// Uses the standard Request and Response, so it needs no framework and no open port.
export function createHandler(handlers: Handlers) {
  async function run<K extends keyof Contract>(name: K, body: unknown): Promise<Response> {
    const input = contract[name].input.safeParse(body);
    if (!input.success) return json({ error: "invalid_input" }, 400);

    const handler = handlers[name] as (value: unknown) => Promise<unknown>;
    const result = await handler(input.data);
    if (result === null) return json({ error: "not_found" }, 404);

    // Parsing the output also strips fields that must not leave the server.
    return json(contract[name].output.parse(result));
  }

  return async (request: Request): Promise<Response> => {
    const { pathname } = new URL(request.url);
    const name = (Object.keys(contract) as (keyof Contract)[]).find(
      (key) => contract[key].path === pathname && contract[key].method === request.method,
    );
    if (!name) return json({ error: "not_found" }, 404);

    const body: unknown = await request.json().catch(() => undefined);
    return run(name, body).catch(() => json({ error: "internal" }, 500));
  };
}
