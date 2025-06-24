import React, { forwardRef } from "react";
import { FormControlGeneral } from "@/src/styles";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import FormHelperText from "@mui/material/FormHelperText";
import MenuItem from "@mui/material/MenuItem";
import { InputSelectProps } from "../interfaces";

export const InputSelect = forwardRef<HTMLDivElement, InputSelectProps>(
  (
    { errorMessage, label, options, width, sx, maxWidth, className, ...rest },
    ref
  ) => {
    return (
      <FormControlGeneral
        variant="outlined"
        style={{ width: width ?? "100%", maxWidth: maxWidth }}
        className={className}
        ref={ref}
        sx={sx}
      >
        <Select
          labelId="demo-simple-select-error-label"
          id="demo-simple-select-error"
          {...rest}
          sx={{
            height: "auto",
            padding: 0,
            borderRadius: "8px",
            "& .MuiSelect-select": {
              padding: "12px 0 12px 16px",
            },
          }}
        >
          {options?.map((option) => (
            <MenuItem value={option.value} key={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>

        {errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
      </FormControlGeneral>
    );
  }
);

InputSelect.displayName = "InputSelect";
