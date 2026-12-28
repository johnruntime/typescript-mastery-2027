# Authorization

[Previous](../authentication/README.md) · [Module](../README.md) · [Next](../postgres/README.md)

Authorization answers **may this user do this, to this thing?**

- **Role-based**: permissions come from a role.
- **Ownership or attribute-based**: they also depend on the resource.

Deny by default, and check next to the data on every request. A common flaw is checking that a user is signed in but not that the record is theirs.

Do not accept roles from the client at registration; the demo's strict schema rejects extra fields.

A role inside a token stays in effect until the token expires. Look it up again for sensitive actions.

## Code

- [authorization.ts](../authentication/demo/src/authorization.ts)
- [app.ts](../authentication/demo/src/app.ts)

## Exercise

Add `DELETE /notes/:id` and test a member, an owner and an admin.
