# Design patterns

[Previous](../solid-principles/README.md) · [Module](../README.md) · [Next](../dependency-injection/README.md)

A pattern is a named solution to a recurring problem. Use one when you have the problem.

| Pattern | Problem it solves |
|---------|-------------------|
| Strategy | swap an algorithm |
| Factory | create the right implementation from input |
| Observer | notify listeners without knowing them |
| Adapter | make a foreign interface fit yours |
| Repository | hide how objects are stored |
| Service | hold an operation that coordinates several objects |

See the [repository and service](../../07-backend-development/demo/src/tasks/service.ts) in the backend module.

## Singleton trade-offs

A module-level value is already created once per process, so a singleton class is rarely needed. Shared global state makes tests depend on each other, hides dependencies, and is **not** shared between several server instances. Prefer creating one instance at startup and passing it in.

## Code

- [strategy and factory](../demo/src/patterns/strategy.ts)
- [observer](../demo/src/patterns/observer.ts)
- [adapter](../demo/src/patterns/adapter.ts)
- [tests](../demo/test/architecture.test.ts)

## Exercise

Add a `drone` shipping strategy and check that no caller changes.
