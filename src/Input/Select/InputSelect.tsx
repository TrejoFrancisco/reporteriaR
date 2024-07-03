import { FormControlGeneral } from "@/src/styles";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import FormHelperText from "@mui/material/FormHelperText";
import MenuItem from "@mui/material/MenuItem";
import { InputSelectProps } from "../interfaces";

export const InputSelect = ({
  errorMessage,
  label,
  options,
  width,
  ...rest
}: InputSelectProps) => {
  return (
    <FormControlGeneral
      sx={{ width: width }}
      error={errorMessage ? true : false}
    >
      <InputLabel id="demo-simple-select-error-label">{label}</InputLabel>

      <Select
        labelId="demo-simple-select-error-label"
        id="demo-simple-select-error"
        label={label}
        {...rest}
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
};
