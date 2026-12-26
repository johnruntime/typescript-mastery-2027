# Module 03: Intermediate TypeScript

[Home](../README.md) · [Previous module](../02-typescript-fundamentals/README.md) · [Next module](../04-advanced-typescript/README.md)

This module moves from describing values to deriving types, so that one change updates everything that depends on it.

| Lesson | Covers |
|--------|--------|
| [Narrowing](narrowing/README.md) | control flow analysis |
| [Type guards and assertion functions](type-guards/README.md) | predicates, `asserts` |
| [Discriminated unions](discriminated-unions/README.md) | modelling states |
| [Generics](generics/README.md) | type parameters, constraints, classes |
| [Utility types](utility-types/README.md) | `Partial`, `Pick`, `Omit` and others |
| [keyof and typeof](keyof-and-typeof/README.md) | deriving types from values |
| [Indexed access types](indexed-access-types/README.md) | reading a type inside a type |
| [Mapped types](mapped-types/README.md) | transforming every property |
| [Conditional types](conditional-types/README.md) | choosing a type |
| [Template literal types](template-literal-types/README.md) | typed string patterns |
| [Modules and namespaces](modules-and-namespaces/README.md) | organising types |

## Module project

Build a small in-memory store: a generic `Repository<T extends { id: string }>`, patches typed with `Partial`, and results returned as a discriminated union.
