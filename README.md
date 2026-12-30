# typescript-mastery-2027

![TypeScript Mastery 2027](assets/banners/banner.svg)

**Zero to Advanced TypeScript Engineer · Open Source Learning Platform**

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![TypeScript 7](https://img.shields.io/badge/TypeScript-7-3178c6.svg)
![Node.js 26 LTS](https://img.shields.io/badge/Node.js-26%20LTS-339933.svg)

A free, practical course that starts with JavaScript and builds toward advanced TypeScript, full-stack development and system design. Each lesson explains one idea, shows code you can run, and gives you exercises.

> **Status:** the course is being written module by module. The table below marks what is ready. Planned modules have no links until their content exists.

## What you will be able to do

- Explain how JavaScript runs, including scope, `this`, prototypes and the event loop.
- Model real data with TypeScript types and read compiler errors with confidence.
- Validate untrusted data at runtime, because types are erased when code runs.
- Build, test and deploy frontend and backend applications.
- Reason about architecture and system design trade-offs.

## Roadmap

```mermaid
flowchart LR
  A[JavaScript foundations] --> B[TypeScript fundamentals]
  B --> C[Intermediate types]
  C --> D[Advanced types]
  D --> E[Configuration and tooling]
  E --> F[Frontend]
  E --> G[Backend]
  F --> H[Type-safe full stack]
  G --> H
  H --> I[Architecture and system design]
  I --> J[Testing, DevOps and projects]
```

Study schedules for 30 to 180 days are in [ROADMAP.md](ROADMAP.md). If you are not sure where to start, read the [learning guide](00-learning-roadmap/README.md).

## Modules

| # | Module | Status |
|---|--------|--------|
| 00 | [Learning guide](00-learning-roadmap/README.md) | Ready |
| 01 | [JavaScript foundations](01-javascript-foundations/README.md) | Ready |
| 02 | [TypeScript fundamentals](02-typescript-fundamentals/README.md) | Ready |
| 03 | [Intermediate TypeScript](03-intermediate-typescript/README.md) | Ready |
| 04 | [Advanced TypeScript](04-advanced-typescript/README.md) (generics, `infer`, type-level programming, Compiler API) | Ready |
| 05 | [Configuration and tooling](05-typescript-configuration/README.md) | Ready |
| 06 | [Frontend](06-frontend-development/README.md) (React, Next.js) | Ready |
| 07 | [Backend](07-backend-development/README.md) (Node.js, Express, Fastify, NestJS, databases) | Ready |
| 08 | [Type-safe engineering](08-type-safe-engineering/README.md) (Zod, API contracts) | Ready |
| 09 | [Software architecture](09-software-architecture/README.md) | Ready |
| 10 | [System design and case studies](10-system-design/README.md) | In progress |
| 11 | Testing | Planned |
| 12 | DevOps and production | Planned |
| 13 | Real-world projects (CLI to microservices) | Planned |
| 14 | Interview preparation | Planned |

## Learning paths

| Path | Modules, in order |
|------|-------------------|
| Frontend | 00, 01, 02, 03, 05, 06, 08, 11, 13 |
| Backend | 00, 01, 02, 03, 05, 07, 08, 09, 11, 12, 13 |
| Full stack and architecture | 00 to 14 |

## Prerequisites

You need to be comfortable using a computer and willing to type code yourself. No programming experience is assumed. Install:

- [Node.js](https://nodejs.org/) 26 LTS (24 also works)
- [Git](https://git-scm.com/)
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)

## Getting started

```bash
git clone https://github.com/johnruntime/typescript-mastery-2027.git
cd typescript-mastery-2027
npm install
npm run check
```

## Contributing

Corrections, lessons, exercises and diagrams are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Report security problems as described in [SECURITY.md](SECURITY.md).

## Official documentation

- [TypeScript documentation](https://www.typescriptlang.org/docs/) and [Playground](https://www.typescriptlang.org/play/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Node.js documentation](https://nodejs.org/docs/)
- [React](https://react.dev/) and [Next.js](https://nextjs.org/docs/)

## Community

Ask questions and propose topics through [GitHub issues](https://github.com/johnruntime/typescript-mastery-2027/issues).

## License

[MIT](LICENSE)
