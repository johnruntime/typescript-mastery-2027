import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Task } from "./schema";

const initialState: { items: Task[] } = { items: [] };

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    added(state, action: PayloadAction<string>) {
      state.items.push({ id: state.items.length + 1, title: action.payload, done: false });
    },
    toggled(state, action: PayloadAction<number>) {
      const task = state.items.find((item) => item.id === action.payload);
      if (task) task.done = !task.done;
    },
  },
});

export const { added, toggled } = tasksSlice.actions;
export const makeStore = () => configureStore({ reducer: { tasks: tasksSlice.reducer } });
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
