# Express

[Previous](../rest-apis/README.md) · [Module](../README.md) · [Next](../fastify/README.md)

Express 5 forwards errors from `async` handlers to the error handler, so most `try`/`catch` blocks are unnecessary.

Build the app in a function that receives its dependencies, and call `listen` in a separate file. Tests can then run it on a random port.

Types from `@types/express` do not validate anything: `req.body` can be any shape. Parse it.

**Choose it** for its large ecosystem and familiarity.

```bash
cd 07-backend-development/demo && npm install && npm run start:express
curl -X POST localhost:3000/tasks -H 'content-type: application/json' -d '{"title":"Learn"}'
```

## Code

- [src/express/app.ts](../demo/src/express/app.ts)
- [src/express/server.ts](../demo/src/express/server.ts)
- [test/express.test.ts](../demo/test/express.test.ts)

## Exercise

Add `PUT /tasks/:id` that replaces a task.
