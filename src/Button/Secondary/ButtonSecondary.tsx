import React from "react";
import Button from "@mui/material/Button";
import { ButtonBaseProps } from "../interfaces";

export const ButtonSecondary = ({
  width,
  content,
  onClick,
  disabled,
  type,
}: ButtonBaseProps) => {
  return (
    <Button
      onClick={onClick}
      variant="outlined"
      disabled={disabled}
      type={type}
      sx={{
        width: width,
        color: "#5BA0C3",
        borderColor: "#5BA0C3",
        
      }}
    >
      {content}
    </Button>
  );
};
