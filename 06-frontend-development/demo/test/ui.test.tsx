// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { TasksPage } from "../src/features/tasks/TasksPage";
import { ThemeProvider, ThemeToggle } from "../src/theme/ThemeContext";

afterEach(cleanup);

const renderPage = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter>
        <TasksPage load={async () => [{ id: 1, title: "Saved task", done: false }]} />
      </MemoryRouter>
    </QueryClientProvider>,
  );

describe("tasks page", () => {
  it("shows loaded tasks and adds a new one", async () => {
    renderPage();
    expect(await screen.findByRole("link", { name: "Saved task" })).toBeDefined();

    fireEvent.change(screen.getByLabelText("New task"), { target: { value: "Fresh task" } });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(await screen.findByRole("link", { name: "Fresh task" })).toBeDefined();
  });

  it("shows a validation message", async () => {
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Enter a title");
  });

  it("toggles the theme through context", () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Theme: light" }));
    expect(screen.getByRole("button", { name: "Theme: dark" })).toBeDefined();
  });
});
