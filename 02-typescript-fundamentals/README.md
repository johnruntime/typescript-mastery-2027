# Module 02: TypeScript fundamentals

[Home](../README.md) · [Previous module](../01-javascript-foundations/README.md) · [Next module](../03-intermediate-typescript/README.md)

## What TypeScript is

TypeScript is JavaScript plus a static type system. It exists to find mistakes before code runs, to power editor completion and refactoring, and to document how data is shaped.

| | JavaScript | TypeScript |
|---|---|---|
| Types checked | while running | before running, then erased |
| Runs directly in browsers | yes | no, it is compiled or stripped first |
| Validates outside data | only if you write checks | only if you write checks |

TypeScript 7 is a native implementation of the compiler, which makes type checking much faster. See the [TypeScript blog](https://devblogs.microsoft.com/typescript/).

## Lessons

| Lesson | Covers |
|--------|--------|
| [Installation](installation/README.md) | setup, running `.ts` |
| [Compiler configuration](compiler-configuration/README.md) | `tsc`, `tsconfig.json` |
| [Annotations](type-annotations/README.md) | annotations, inference |
| [Primitive types](primitive-types/README.md) | `null`, `any`, `unknown`, `never`, `void` |
| [Arrays and tuples](arrays-and-tuples/README.md) | ordered data |
| [Objects](objects/README.md) | optional, readonly, structural typing |
| [Functions](functions/README.md) | parameters, callbacks, overloads |
| [Interfaces](interfaces/README.md) | extending, implementing |
| [Type aliases](type-aliases/README.md) | aliases, intersections |
| [Enums](enums/README.md) | enums and const objects |
| [Unions](union-types/README.md) | narrowing, assertions, `satisfies` |
| [Literal types](literal-types/README.md) | exact values, exhaustiveness |

## Reading the examples

A line marked `// @ts-expect-error` is a deliberate mistake. The type check **fails if that line stops being an error**, so the claim stays tested.

## Module project

Convert your expense tracker from module 01 to TypeScript with no `any` and no type assertions.
