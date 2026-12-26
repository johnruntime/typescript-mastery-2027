# Event loop

[Previous](../async-await/README.md) · [Module](../README.md) · [Next](../modules/README.md)

JavaScript runs your code on one thread. The **call stack** holds the functions now running. Timers and I/O are handled by the runtime, which queues callbacks to run later.

```mermaid
flowchart LR
  S[Call stack] -->|empty| M[Run all microtasks]
  M --> T[Take one task]
  T --> S
  R[Runtime: timers, I/O] --> Q[Task queues]
  Q --> T
```

- **Microtasks**: promise reactions, `await` continuations, `queueMicrotask`.
- **Tasks** (macrotasks): timers, I/O and, in browsers, user events.

All waiting microtasks run before the next task. Node.js also has phases and a `process.nextTick` queue; see the [Node.js event loop guide](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick).

## Practical effect

A long loop blocks everything, including other users' requests on a server. Split the work or move it to a worker thread.

Run it: `node example.js`

## Exercises

1. Predict, then verify, the order of: a `setTimeout`, two chained `then` calls and a normal `log`.
2. Write `yieldToEventLoop()` that lets pending timers run.

[Solutions](../../solutions/01-javascript-foundations/event-loop.js)
