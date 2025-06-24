import { ReactNode } from "react";
import  {BaseSelectProps} from "@mui/material/Select";
import  {OutlinedInputProps} from "@mui/material/OutlinedInput";
import InputBase, {InputBaseProps} from '@mui/material/InputBase';
import {FormControlProps} from "@mui/material/FormControl";

export interface InputTextProps extends OutlinedInputProps{
  errorMessage?:       string;
  label?:              string;
  icon?:               ReactNode;
  showPassword?:       boolean;
  toggleShowPassword?: () => void;
  width?:              string;
  maxWidth?:           string;
  height?:             string;
  id:                  string;
  padding?:            number;
};

interface Option {
  label: string | number;
  value: string | number;
}

export interface InputSelectProps extends BaseSelectProps{
  label?:        string;
  errorMessage?: string;
  options?:      Option[];
  width?:        string;
  maxWidth?: string;
}
