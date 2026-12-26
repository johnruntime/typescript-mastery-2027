# Declaration files and augmentation

[Previous](../structural-typing/README.md) · [Module](../README.md) · [Next](../module-resolution/README.md)

A `.d.ts` file describes types for code that exists elsewhere. It emits nothing.

- Set `declaration: true` to generate them for your library.
- Many packages ship their own; others come from `@types/...`.
- A declaration is a **promise**: the compiler cannot check it against the JavaScript.

## Module augmentation

Add members to a module's interface from your own file:

```ts
declare module "./events.ts" {
  interface AppEvents { "user:created": { id: string } }
}
```

The file must itself be a module, and you can only extend existing declarations. Express and many plugin systems use this.

In this folder, `legacy.d.ts` types the plain JavaScript in `legacy.js`.

Run it: `node example.ts`

## Exercise

Write a declaration for a JavaScript function `clamp(value, min, max)`. Then explain what happens if the declaration is wrong.

[Solution](../../solutions/04-advanced-typescript/declaration-files.ts)
