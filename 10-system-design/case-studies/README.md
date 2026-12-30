# System design case studies

[Home](../../README.md) · [Module 10](../README.md)

Try each design yourself before reading it. The numbers are stated assumptions, not facts about any real company, and there is more than one good answer.

| # | Case study | Main challenge |
|---|------------|----------------|
| 1 | [URL shortener](url-shortener/README.md) | read-heavy lookup |
| 2 | [Real-time chat](realtime-chat/README.md) | ordering and delivery |
| 3 | [E-commerce platform](ecommerce/README.md) | inventory and orders |
| 4 | [Notification service](notification-service/README.md) | fan-out and preferences |
| 5 | [Video streaming](video-streaming/README.md) | storage, encoding and delivery |
| 6 | [Social media platform](social-media/README.md) | feed fan-out |
| 7 | [Payment processing](payment-processing/README.md) | correctness of money |
| 8 | [Multi-tenant SaaS](multi-tenant-saas/README.md) | tenant isolation |
| 9 | [Distributed job queue](distributed-job-queue/README.md) | failed and slow workers |
| 10 | [Authentication platform](authentication-platform/README.md) | sessions and keys |

The code implements the hardest rule of each design in memory, not a complete system.

```bash
cd 10-system-design/case-studies/demo
npm install && npm run check
```
