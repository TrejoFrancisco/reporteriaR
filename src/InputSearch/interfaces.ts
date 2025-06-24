import { OutlinedInputProps } from "@mui/material/OutlinedInput";

export interface InputSearchtProps extends OutlinedInputProps {
  label?: string;
  width?: string;
  maxWidth?: string;
  height?: string;
  onClickSearch?: () => void;
  errorMessage?: string;
}
