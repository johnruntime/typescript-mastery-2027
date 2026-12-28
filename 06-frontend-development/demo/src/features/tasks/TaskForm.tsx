import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "../../shared/Button";
import { newTaskSchema, type NewTask } from "./schema";

export function TaskForm({ onAdd }: { onAdd: (task: NewTask) => void }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewTask>({ resolver: zodResolver(newTaskSchema), defaultValues: { title: "" } });

  const submit = handleSubmit((values) => {
    onAdd(values);
    reset();
  });

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="title">New task</label>
      <input id="title" aria-invalid={errors.title ? true : false} {...register("title")} />
      {errors.title && <p role="alert">{errors.title.message}</p>}
      <Button type="submit" variant="primary">
        Add
      </Button>
    </form>
  );
}
