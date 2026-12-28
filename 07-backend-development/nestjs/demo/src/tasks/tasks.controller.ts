import { Body, Controller, Get, Param, ParseIntPipe, Post } from "@nestjs/common";
import { z } from "zod";
import { TasksService, type Task } from "./tasks.service.js";

const createTaskSchema = z.strictObject({ title: z.string().trim().min(1).max(100) });
type CreateTask = z.infer<typeof createTaskSchema>;

@Controller("tasks")
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Post()
  create(@Body({ schema: createTaskSchema }) body: CreateTask): Task {
    return this.tasks.create(body.title);
  }

  @Get(":id")
  get(@Param("id", ParseIntPipe) id: number): Task {
    return this.tasks.get(id);
  }
}
