# System design fundamentals

[Module](../README.md) · [Next](../load-balancing/README.md)

## Method

1. **Functional requirements**: what users can do.
2. **Non-functional requirements**: latency, availability, durability, consistency, security, cost. Give numbers.
3. **Capacity estimate**.
4. **API and data model**.
5. **High-level design**, then the hardest part in detail.
6. **Failures and trade-offs**.

## Capacity

A day has 86,400 seconds, so 1 million requests a day is about 12 per second on average. Plan for the peak. Estimates only need the right order of magnitude.

## Words

| Term | Meaning |
|------|---------|
| Scalability | handles more load by adding resources |
| Availability | share of time it works |
| Reliability | does the right thing over time |
| Fault tolerance | keeps working when a part fails |

99.9% availability allows about 8.8 hours of downtime a year; 99.99% about 53 minutes. Parts in a chain multiply, lowering availability. Redundant copies raise it, if they fail independently.

Scale **up** (bigger machine) first if it is enough. Scale **out** (more machines) needs stateless services.

## Code

- [capacity.ts](../demo/src/capacity.ts)
- [tests](../demo/test/system.test.ts)

## Exercise

Estimate traffic and five-year storage for a photo-sharing service. State every assumption.
