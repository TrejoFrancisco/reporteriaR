import React from "react";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import IconButton from "@mui/material/IconButton";
import { FormControlGeneral } from "@/src/styles";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormHelperText from "@mui/material/FormHelperText";
import { InputTextProps } from "../interfaces";

export const InputPassword = React.forwardRef<HTMLInputElement, InputTextProps>(
  (
    {
      errorMessage,
      label,
      disabled,
      showPassword,
      toggleShowPassword,
      ...rest
    },
    ref
  ) => {
    return (
      <FormControlGeneral
        variant="outlined"
        fullWidth
        error={errorMessage ? true : false}
        disabled={disabled}
      >
        <InputLabel htmlFor="outlined-adornment-password">{label}</InputLabel>
        <OutlinedInput
          id="outlined-adornment-password"
          ref={ref}
          type={!showPassword ? "password" : "text"}
          {...rest}
          endAdornment={
            <InputAdornment position="start">
              <IconButton
                aria-label="toggle password visibility"
                onClick={toggleShowPassword}
                disabled={disabled}
                edge="end"
              >
                {!showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
          label={label}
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
InputPassword.displayName = "InputPassword";
