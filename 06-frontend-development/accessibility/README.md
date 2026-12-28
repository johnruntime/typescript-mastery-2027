# Accessibility

[Previous](../performance/README.md) · [Module](../README.md) · [Next](../frontend-architecture/README.md)

- Use real elements: `button`, `label`, `nav`, `main`.
- Every input needs a label.
- Announce errors with `role="alert"` and status with `aria-live`.
- Move focus sensibly, as the Clear button does.
- Test with the keyboard alone.

Types cannot prove an interface is accessible. Querying by role in tests helps catch missing semantics. See the [WAI-ARIA practices](https://www.w3.org/WAI/ARIA/apg/).

## Code

- [src/features/tasks/TaskForm.tsx](../demo/src/features/tasks/TaskForm.tsx)
- [src/features/tasks/TasksPage.tsx](../demo/src/features/tasks/TasksPage.tsx)

## Exercise

Add a checkbox to complete a task, with an accessible name.
