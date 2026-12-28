"use client";

import { useActionState } from "react";
import { createTask, type FormState } from "./actions";

const initial: FormState = { error: null };

export function AddForm() {
  const [state, action, pending] = useActionState(createTask, initial);

  return (
    <form action={action}>
      <label htmlFor="title">New task</label>
      <input id="title" name="title" required />
      <button type="submit" disabled={pending}>
        Add
      </button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
