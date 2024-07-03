import { MouseEventHandler, ReactNode } from "react";
import {ButtonProps} from "@mui/material/Button";

export interface ButtonBaseProps extends ButtonProps {
  text?: ReactNode;
  width?: string;
  maxWidth?: string;
  // onClick?: MouseEventHandler<HTMLButtonElement>;
  // disabled?: boolean;
  // type?: "button" | "submit" | "reset";
}

