import React from "react";
import Button from "@mui/material/Button";
import { ButtonBaseProps } from "../interfaces";

export const ButtonSecondary = ({
  width,
  text,
  onClick,
  disabled,
  maxWidth,
  type,
  marginRight,
  ...rest
}: ButtonBaseProps) => {
  return (
    <Button
      {...rest}
      onClick={onClick}
      variant="outlined"
      disabled={disabled}
      type={type}
      sx={{
        width: width,
        color: "#5BA0C3",
        borderColor: "#5BA0C3",
        maxWidth: maxWidth,
        marginRight: marginRight,
        gap: "8px",
      }}
    >
      {text}
    </Button>
  );
};
