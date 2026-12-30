# SOLID principles

[Module](../README.md) · [Next](../design-patterns/README.md)

| Principle | Plain meaning | Warning sign |
|-----------|---------------|--------------|
| Single responsibility | one reason to change | a class that validates, saves and emails |
| Open/closed | add behaviour without editing stable code | a `switch` on type repeated in many places |
| Liskov substitution | any implementation works where the interface is expected | an override that throws "not supported" |
| Interface segregation | small, focused interfaces | fakes full of unused methods |
| Dependency inversion | rules depend on interfaces, not tools | domain code importing a database client |

These are guidelines, not laws. In TypeScript a function type often does the job of a one-method interface. Do not add abstraction before there is a second reason for it.

## Code

- [notifications.ts](../demo/src/solid/notifications.ts)

## Exercise

Add a `PushSender` without changing `Notifier`.
