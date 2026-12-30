# Module 09: Software architecture

[Home](../README.md) · [Previous module](../08-type-safe-engineering/README.md) · [Next module](../10-system-design/README.md)

Architecture is deciding where things go so that change stays cheap. Every choice here has a cost.

| Lesson | Covers |
|--------|--------|
| [SOLID principles](solid-principles/README.md) | five design guidelines |
| [Design patterns](design-patterns/README.md) | factory, strategy, observer, adapter, singleton |
| [Dependency injection](dependency-injection/README.md) | passing dependencies in |
| [Clean and hexagonal architecture](clean-architecture/README.md) | boundaries and separation of concerns |
| [Domain-driven design](domain-driven-design/README.md) | model the business |
| [Event-driven architecture](event-driven-architecture/README.md) | events, retries, outbox |
| [Monoliths and microservices](microservices/README.md) | when to split |
| [Architecture in a monorepo](monorepos/README.md) | packages as boundaries |

## Run the demo

```bash
cd 09-software-architecture/demo
npm install && npm run check
```

## Module project

Restructure the module 07 task API into domain, application and adapters, and write down one decision you rejected and why.
