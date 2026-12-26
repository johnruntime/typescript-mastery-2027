# Variance

[Previous](../recursive-types/README.md) · [Module](../README.md) · [Next](../structural-typing/README.md)

Variance describes how subtyping of `T` affects subtyping of `F<T>`. Assume `Dog extends Animal`.

| Position | Rule | Example |
|----------|------|---------|
| Output (covariant) | `Producer<Dog>` fits `Producer<Animal>` | return values |
| Input (contravariant) | `Consumer<Animal>` fits `Consumer<Dog>` | parameters |
| Both (invariant) | neither direction | read and write |

`out T` and `in T` annotations state the intent and are checked.

Two known holes: mutable arrays are treated as covariant, and **method** syntax checks parameters bivariantly. Write callbacks as properties (`handle: (x: T) => void`) to get the strict check.

Run it: `node example.ts`

## Exercise

Use a read-only array so a function cannot add a wrong item to the caller’s list.

[Solution](../../solutions/04-advanced-typescript/variance.ts)
