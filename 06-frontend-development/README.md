# Module 06: Frontend development

[Home](../README.md) · [Previous module](../05-typescript-configuration/README.md) · [Next module](../07-backend-development/README.md)

The lessons share one tested application, a small task manager in [demo](demo/package.json), plus a [Next.js app](nextjs/demo/package.json).

| Lesson | Covers |
|--------|--------|
| [React with TypeScript](react-with-typescript/README.md) | setup, JSX, events, composition |
| [Component props](component-props/README.md) | native props, variants, generics |
| [Hooks](hooks/README.md) | state, effects, refs, custom hooks |
| [Context API](context-api/README.md) | typed context with a safe hook |
| [State management](state-management/README.md) | local state, Zustand, Redux Toolkit, TanStack Query |
| [Forms and validation](forms-and-validation/README.md) | React Hook Form and Zod |
| [API integration](api-integration/README.md) | fetching and validating data |
| [Routing](routing/README.md) | React Router 8 and typed parameters |
| [Performance](performance/README.md) | measure, split, defer |
| [Accessibility](accessibility/README.md) | semantics, labels, keyboard |
| [Frontend architecture](frontend-architecture/README.md) | feature folders and boundaries |
| [Next.js with TypeScript](nextjs/README.md) | App Router, Server Components, Server Actions, deployment |

## Run the React app

```bash
cd 06-frontend-development/demo
npm install
npm run check   # type check, tests, build
npm run dev
```

## Run the Next.js app

```bash
cd 06-frontend-development/nextjs/demo
npm install
npm run dev
```

## Module project

Extend the task manager with due dates, editing and a backend from the Next.js app.
