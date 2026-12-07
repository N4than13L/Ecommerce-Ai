import { createContext, useContext } from "react";

import type { Theme } from "@/lib/theme";

export interface ThemeContextValue {
  /** Theme chosen by the user ("system" follows the OS preference). */
  theme: Theme;
  /** Theme currently applied to the document. */
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error("useTheme must be used inside a ThemeProvider");
  }
  return context;
}
