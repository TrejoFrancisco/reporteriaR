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
  // breakpoints: {
  //   values: {
  //     xs: 320,
  //     sm: 480,
  //     md: 768,
  //     lg: 976,
  //     xl: 1280,
  //   },
  // },

  palette: {
    primary: {
      light: '#757ce8',
      main: '#3f50b5',
      dark: '#002884',
      contrastText: '#fff',
    },
    secondary: {
      light: '#ff7961',
      main: '#5290c4',
      dark: '#1B2F6B',
      contrastText: '#FFF',
    },
  },
});

export default theme;
