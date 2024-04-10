"use client";
import { Ubuntu } from "next/font/google";
import { createTheme } from "@mui/material/styles";

const ubuntu = Ubuntu({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

const theme = createTheme({
  typography: {
    fontFamily: ubuntu.style.fontFamily,
  },
});

export default theme;
