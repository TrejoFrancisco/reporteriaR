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
      xs: 320,
      sm: 480,
      md: 768,
      lg: 976,
      xl: 1280,
    },
  },
});

export default theme;
