import { ThemeProvider } from "@mui/material";
import React from "react";
import { createdTheme } from "../theme/theme";

export default function ThemeContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      theme={createdTheme}
      defaultMode="system"
      disableTransitionOnChange
      noSsr
    >
      {children}
    </ThemeProvider>
  );
}
