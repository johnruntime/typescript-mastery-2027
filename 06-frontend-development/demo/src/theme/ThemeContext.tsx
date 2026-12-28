import { createContext, useContext, useState, type ReactNode } from "react";
import { Button } from "../shared/Button";

type Theme = { mode: "light" | "dark"; toggle: () => void };

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Theme["mode"]>("light");
  const toggle = () => setMode((current) => (current === "light" ? "dark" : "light"));
  return <ThemeContext value={{ mode, toggle }}>{children}</ThemeContext>;
}

export function useTheme(): Theme {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("useTheme needs a ThemeProvider");
  return theme;
}

export function ThemeToggle() {
  const { mode, toggle } = useTheme();
  return <Button onClick={toggle}>Theme: {mode}</Button>;
}
