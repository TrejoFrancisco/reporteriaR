"use client";
import { Source_Sans_3 } from "next/font/google";
import { createTheme } from "@mui/material/styles";

const soucer_sans = Source_Sans_3({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

const theme = createTheme({
  typography: {
    fontFamily: soucer_sans.style.fontFamily,
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 769,
      lg: 1200,
      xl: 1536,
    },
  },
});

export default theme;
