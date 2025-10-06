"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  typography: {
    fontFamily: "var(--font-roboto), var(--font-noto), sans-serif",
    body1: {
      fontFamily: "var(--font-noto), sans-serif",
      fontWeight: 400,
    },
    body2: {
      fontFamily: "var(--font-roboto), sans-serif",
      fontWeight: 400,
    },
  },
});
