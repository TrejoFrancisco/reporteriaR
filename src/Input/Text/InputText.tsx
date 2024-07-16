import React from "react";
import { FormControlGeneral } from "@/src/styles";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormHelperText from "@mui/material/FormHelperText";
import { InputTextProps } from "../interfaces";

export const InputText = React.forwardRef<HTMLInputElement, InputTextProps>(
  ({ errorMessage, label, icon, width, maxWidth, height, ...rest}, ref) => {
    return (
      <FormControlGeneral
        variant="outlined"
        error={errorMessage ? true : false}
        sx={{
          width: width ?? "100%",
          maxWidth: maxWidth,
         
        }}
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
          sx={{
            height: height
          }}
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
