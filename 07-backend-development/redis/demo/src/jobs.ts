import { Queue, QueueEvents, Worker } from "bullmq";
import { z } from "zod";
import { redisOptions } from "./connection.ts";

export const emailSchema = z.object({ orderId: z.string().min(1), to: z.email() });
export type EmailJob = z.infer<typeof emailSchema>;

export async function createEmailQueue(name: string, send: (job: EmailJob) => Promise<void>) {
  const connection = redisOptions();
  const queue = new Queue<EmailJob>(name, { connection });
  const events = new QueueEvents(name, { connection });
  // Job data crosses a process boundary, so validate it again in the worker.
  const worker = new Worker<EmailJob>(name, async (job) => send(emailSchema.parse(job.data)), {
    connection,
    concurrency: 5,
  });
  await Promise.all([events.waitUntilReady(), worker.waitUntilReady()]);

  return {
    queue,
    events,
    // The same jobId is ignored while the job exists, so a repeated request adds nothing.
    enqueue: (data: EmailJob) =>
      queue.add("receipt", data, {
        jobId: `receipt-${data.orderId}`,
        attempts: 3,
        backoff: { type: "exponential", delay: 50 },
        removeOnComplete: { age: 3600 },
        removeOnFail: { count: 1000 },
      }),
    async close() {
      await worker.close();
      await events.close();
      await queue.close();
    },
  };
}
