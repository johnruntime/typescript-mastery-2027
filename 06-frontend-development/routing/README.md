# Routing

[Previous](../api-integration/README.md) · [Module](../README.md) · [Next](../performance/README.md)

Import from `react-router` (the separate `react-router-dom` package was removed in version 8). The demo uses declarative mode.

URL parameters are always `string | undefined` at the type level. Validate and convert them before use.

React Router's framework mode can generate route types; see the [React Router documentation](https://reactrouter.com/).

## Code

- [src/App.tsx](../demo/src/App.tsx)

## Exercise

Make the task details page show the task title, and handle an invalid id.
