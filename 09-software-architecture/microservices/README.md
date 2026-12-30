# Monoliths and microservices

[Previous](../event-driven-architecture/README.md) · [Module](../README.md) · [Next](../monorepos/README.md)

| | Modular monolith | Microservices |
|---|---|---|
| Deployment | one unit | many, independently |
| Calls | in process | over a network that fails |
| Data | one database, clear module ownership | each service owns its data |
| Transactions | local | sagas and eventual consistency |
| Operations | simple | tracing, discovery, versioning |

**Start with a modular monolith.** Split a module out when there is a concrete reason: a team that must release independently, very different scaling needs, or isolation of failures.

Services that share a database or must be deployed together are a *distributed monolith*: the costs of both.

A **saga** is a sequence of local transactions with compensating actions, such as refunding a charge when stock cannot be reserved.

```mermaid
flowchart LR
  G[gateway] --> O[orders] --> OD[(orders db)]
  G --> C[catalog] --> CD[(catalog db)]
  O -->|events| B[[broker]] --> N[notifications]
```

## Exercise

Draw the bounded contexts of an online course site and decide which, if any, to split out.
