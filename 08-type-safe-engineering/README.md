# Module 08: Type-safe engineering

[Home](../README.md) · [Previous module](../07-backend-development/README.md) · [Next module](../09-software-architecture/README.md)

Compile-time types catch mistakes in your code. Runtime validation catches bad data from everywhere else. You need both.

| Lesson | Covers |
|--------|--------|
| [Runtime validation](runtime-validation/README.md) | types are erased; trust boundaries |
| [Zod](zod/README.md) | schemas, safe parsing, transforms |
| [API contracts](api-contracts/README.md) | one definition for both sides |
| [End-to-end type safety](end-to-end-typesafety/README.md) | from database to interface |
| [Type-safe error handling](error-handling/README.md) | result types |
| [Branded types](branded-types/README.md) | validated identifiers |
| [Schema-driven development](schema-driven-development/README.md) | design the data first |

## Run the demo

```bash
cd 08-type-safe-engineering/demo
npm install && npm run check
```

## Module project

Add a shared contract to the task manager from module 06 and the API from module 07.
