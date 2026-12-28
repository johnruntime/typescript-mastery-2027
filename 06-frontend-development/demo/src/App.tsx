import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useState } from "react";
import { Link, Route, Routes, useParams } from "react-router";
import { TasksPage } from "./features/tasks/TasksPage";
import { ThemeProvider, ThemeToggle } from "./theme/ThemeContext";

const About = lazy(() => import("./shared/About"));

function TaskDetails() {
  const { id } = useParams();
  return <p>Task number {id ?? "unknown"}</p>;
}

export function App() {
  const [client] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={client}>
      <ThemeProvider>
        <nav aria-label="Main">
          <Link to="/">Tasks</Link> <Link to="/about">About</Link>
        </nav>
        <ThemeToggle />
        <main>
          <Suspense fallback={<p>Loading...</p>}>
            <Routes>
              <Route path="/" element={<TasksPage />} />
              <Route path="/tasks/:id" element={<TaskDetails />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<p>Page not found</p>} />
            </Routes>
          </Suspense>
        </main>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
