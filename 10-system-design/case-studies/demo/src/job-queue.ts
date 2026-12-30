type Job = { id: string; attempts: number; runAt: number; leaseUntil: number; token: number };

// A worker leases a job. If it dies, the lease expires and another worker takes it.
export function createJobQueue(maxAttempts: number, now: () => number = Date.now) {
  const jobs = new Map<string, Job>();
  const dead: string[] = [];
  let tokens = 0;

  const fail = (job: Job) => {
    if (job.attempts >= maxAttempts) {
      jobs.delete(job.id);
      dead.push(job.id);
    } else {
      job.leaseUntil = 0;
      job.runAt = now() + 1000 * 2 ** (job.attempts - 1);
    }
  };
  const owned = (id: string, token: number) => {
    const job = jobs.get(id);
    // A late worker holds an old token and must not change the job.
    return job && job.token === token && job.leaseUntil > now() ? job : undefined;
  };

  return {
    dead,
    add(id: string): void {
      if (!jobs.has(id)) jobs.set(id, { id, attempts: 0, runAt: now(), leaseUntil: 0, token: 0 });
    },
    lease(ms: number): { id: string; token: number } | undefined {
      for (const job of jobs.values()) {
        if (job.leaseUntil > now() || job.runAt > now()) continue;
        if (job.attempts >= maxAttempts) {
          fail(job); // its last worker disappeared
          continue;
        }
        job.attempts += 1;
        job.leaseUntil = now() + ms;
        job.token = ++tokens;
        return { id: job.id, token: job.token };
      }
      return undefined;
    },
    complete(id: string, token: number): boolean {
      return owned(id, token) ? jobs.delete(id) : false;
    },
    reject(id: string, token: number): boolean {
      const job = owned(id, token);
      if (job) fail(job);
      return job !== undefined;
    },
  };
}
