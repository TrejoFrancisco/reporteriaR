import React from "react";
import { FormControlGeneral } from "@/src/styles";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormHelperText from "@mui/material/FormHelperText";
import { InputTextProps } from "../interfaces";

export const InputText = React.forwardRef<HTMLInputElement, InputTextProps>(
  (
    { errorMessage, label, icon, width, maxWidth, height, id, padding, ...rest },
    ref
  ) => {
    return (
      <FormControlGeneral
        variant="outlined"
        error={errorMessage ? true : false}
        sx={{
          width: width ?? "100%",
          maxWidth: maxWidth,
        }}
      >
        <InputLabel htmlFor={id}>{label}</InputLabel>
        <OutlinedInput
          ref={ref}
          {...rest}
          id={id}
          type="text"
          label={label}
          endAdornment={
            icon && <InputAdornment position="end">{icon}</InputAdornment>
          }
          sx={{
            height: "auto",
            padding: padding ?? 0,
            backgroundColor: "white",
            borderRadius: "8px",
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
