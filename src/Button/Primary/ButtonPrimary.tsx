import React from "react";
import Button from "@mui/material/Button";
import { ButtonBaseProps } from "../interfaces";

export const ButtonPrimary = ({ text, width, alignSelf, margin, height, ...rest }: ButtonBaseProps) => {
  return (
    <Button
      {...rest}
      variant="contained"
      sx={{
        width: width,
        alignItems: "center",
        gap: "8px",
        backgroundColor: "#2b4b8c",
        alignSelf: alignSelf,
        margin: margin,
        height: height,
        "&:hover": {
          backgroundColor: "#1b2f6b",

        },
      }}
    >
      {text}
    </Button>
  );
};
