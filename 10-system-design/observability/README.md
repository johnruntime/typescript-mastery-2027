# Observability

[Previous](../message-queues/README.md) · [Module](../README.md) · [Case studies](../case-studies/README.md)

Observability is being able to ask why a system behaves as it does from what it emits.

| Signal | Answers |
|--------|---------|
| Logs | what happened in one event |
| Metrics | how much and how often |
| Traces | where one request spent its time |

```mermaid
sequenceDiagram
  Gateway->>Orders: request (trace id)
  Orders->>Database: query (same trace id)
  Orders->>Payments: charge (same trace id)
```

For services, watch rate, errors and duration; for resources, utilisation, saturation and errors. Use percentiles, because averages hide slow requests.

Set a **service level objective**, for example 99.9% of requests succeed over 30 days. The remaining 0.1% is the error budget. Alert on what users feel, and link every alert to an action.

[OpenTelemetry](https://opentelemetry.io/docs/) is the vendor-neutral standard for producing these signals. Never put secrets or personal data in them.

## Exercise

Define an objective and two alerts for the task API.
