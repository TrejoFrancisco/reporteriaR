import React from "react";
import Button from "@mui/material/Button";
import { ButtonBaseProps } from "../interfaces";

export const TertiaryButton = ({ text, width, ...rest }: ButtonBaseProps) => {
  return (
    <Button
      {...rest}
      variant="contained"
      sx={{
        width: width,
        alignItems: "center",
        gap: "8px",
        backgroundColor: "rgb(241, 57, 59)",
        "&:hover": {
          backgroundColor: "rgb(206, 48, 50)",
        },
      }}
    >
      {text}
    </Button>
  );
};
