export type Project = { id: string; tenantId: string; name: string };
type Context = { tenantId: string; plan: "free" | "pro" };

const limits = { free: 2, pro: 100 } as const;

// Every query is bound to a tenant taken from the session, never from the request body.
export function createProjectStore() {
  const rows: Project[] = [];

  return (context: Context) => {
    const mine = () => rows.filter((row) => row.tenantId === context.tenantId);
    return {
      list: (): Project[] => mine().map((row) => ({ ...row })),
      find(id: string): Project | undefined {
        const row = mine().find((r) => r.id === id);
        return row && { ...row };
      },
      create(name: string): Project {
        if (mine().length >= limits[context.plan]) throw new Error("Plan limit reached");
        const row = { id: `p${rows.length + 1}`, tenantId: context.tenantId, name };
        rows.push(row);
        return { ...row };
      },
    };
  };
}
