import React from "react";
import Button from "@mui/material/Button";
import { ButtonBaseProps } from "../interfaces";

export const ButtonPrimary = ({ text, width, ...rest }: ButtonBaseProps) => {
  return (
    <Button
      {...rest}
      variant="contained"
      sx={{
        width: width,
        alignItems: "center",
        gap: "8px",
        backgroundColor: "#2b4b8c",
        "&:hover": {
          backgroundColor: "#1b2f6b",
        },
      }}
    >
      {text}
    </Button>
  );
};
