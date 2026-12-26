# Learning guide

[Home](../README.md) · [Schedules](../ROADMAP.md)

## Where to start

| You can... | Start at |
|------------|----------|
| Not yet write a function | Module 01, JavaScript foundations |
| Write JavaScript but not explain closures or the event loop | The same module, those lessons first |
| Use JavaScript comfortably | Module 02, TypeScript fundamentals |
| Use TypeScript with mostly basic types | Module 03, Intermediate TypeScript |

## Why JavaScript comes first

TypeScript is JavaScript with a static type system on top. The compiler checks your types and then removes them. What runs is JavaScript, so behaviour such as `this`, closures and promise ordering is exactly the same.

```mermaid
flowchart LR
  S[".ts source"] --> P[Parse]
  P --> C[Type check]
  P --> E[Remove types and emit]
  E --> J[".js output"]
  J --> R[Node.js or browser]
  C --> D[Diagnostics]
```

## How to study a lesson

1. Read the explanation.
2. Type the example and run it.
3. Change something and predict the result before running again.
4. Do the exercises before opening the solution.

## Progress checklist

Copy this list into your own notes or fork.

- [ ] JavaScript foundations
- [ ] TypeScript fundamentals
- [ ] Intermediate TypeScript
- [ ] Advanced TypeScript
- [ ] Configuration and tooling
- [ ] Frontend
- [ ] Backend
- [ ] Type-safe engineering
- [ ] Architecture
- [ ] System design
- [ ] Testing
- [ ] DevOps
- [ ] Projects
- [ ] Interview preparation
