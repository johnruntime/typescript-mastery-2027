// Stop taking new work, finish what is running, and give up after a time limit.
export function onShutdown(close: () => Promise<void>, timeoutMs = 10_000): void {
  let closing = false;

  const shutdown = () => {
    if (closing) return;
    closing = true;
    setTimeout(() => process.exit(1), timeoutMs).unref();
    close().then(
      () => process.exit(0),
      () => process.exit(1),
    );
  };

  process.once("SIGTERM", shutdown);
  process.once("SIGINT", shutdown);
}
