# NestJS

[Previous](../websockets/README.md) · [Module](../README.md) · [Next](../clean-architecture/README.md)

NestJS is a structured framework built on modules, controllers and injectable providers. It helps larger teams follow one layout, at the cost of more concepts.

## NestJS 12

Its packages ship as ES modules, and route decorators accept any [Standard Schema](https://standardschema.dev/) validator such as Zod, through `StandardSchemaValidationPipe`. See the [validation guide](https://docs.nestjs.com/application/validation).

Nest uses the older decorators, so enable `experimentalDecorators` and `emitDecoratorMetadata`. Node cannot run decorator syntax directly, so compile first.

The demo compiles with `tsc` from TypeScript 7. The Nest command line depends on the compiler API, so check its TypeScript 7 support before using it.

```bash
cd 07-backend-development/nestjs/demo
npm install && npm run check && npm start
```

## Code

- [controller](../nestjs/demo/src/tasks/tasks.controller.ts)
- [service](../nestjs/demo/src/tasks/tasks.service.ts)
- [module](../nestjs/demo/src/app.module.ts)
- [tests](../nestjs/demo/test/app.test.ts)

## Exercise

Add a guard that requires an API key.
