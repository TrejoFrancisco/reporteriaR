import React from "react";
import { FormControlGeneral } from "@/src/styles";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormHelperText from "@mui/material/FormHelperText";
import { InputTextProps } from "../interfaces";

export const InputText = React.forwardRef<HTMLInputElement, InputTextProps>(
  ({ errorMessage, label, icon, ...rest}, ref) => {
    return (
      <FormControlGeneral
        variant="outlined"
        fullWidth
        error={errorMessage ? true : false}
      >
        <InputLabel htmlFor="outlined-adornment-name">{label}</InputLabel>
        <OutlinedInput
          ref={ref}
          {...rest}
          id="outlined-adornment-name"
          type="text"
          label={label}
          endAdornment={
            icon && <InputAdornment position="end">{icon}</InputAdornment>
          }
        />
        {errorMessage && (
          <FormHelperText id="component-error-text">
            {errorMessage}
          </FormHelperText>
        )}
      </FormControlGeneral>
    );
  }
);
InputText.displayName = "InputText";
