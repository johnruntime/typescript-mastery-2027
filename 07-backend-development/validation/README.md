# Request validation

[Previous](../middleware/README.md) · [Module](../README.md) · [Next](../error-handling-and-logging/README.md)

Check the body, path parameters, query string and headers before using them.

- `z.strictObject` rejects unexpected fields, which stops a client from setting values such as `admin`.
- Query and path values are strings; `z.coerce` converts them.
- Limit body size as well as field length.

Validation says the input has the right shape. It does not say this user may act on it; that is authorisation, covered in the next part of this module.

## Code

- [src/tasks/schema.ts](../demo/src/tasks/schema.ts)

## Exercise

Reject titles that contain control characters.
