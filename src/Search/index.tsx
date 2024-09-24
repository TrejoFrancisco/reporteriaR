"use client";

import React from "react";
import { FormControlGeneral } from "../styles";
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import { InputSearchtProps } from "./interfaces";

export const SearchGeneral = React.forwardRef<
  HTMLInputElement,
  InputSearchtProps
>(({ label, width, maxWidth, onClickSearch, className, ...rest }, ref) => {
  return (
    <FormControlGeneral
      variant="outlined"
      style={{ width: width ?? "100%", maxWidth: maxWidth }}
      className={className}
    >
      <InputLabel htmlFor="outlined-adornment-text">{label}</InputLabel>
      <OutlinedInput
        id="outlined-adornment-text"
        type="search"
        ref={ref}
        {...rest}
        //   value={paramsToGetData.Search}
        //   onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
        //     setParamsToGetData({
        //       ...paramsToGetData,
        //       Search: event.target.value,
        //     });
        //   }}
        endAdornment={
          <InputAdornment position="end">
            <Tooltip title="Buscar" placement="top" arrow>
              <IconButton onClick={onClickSearch}>
                <SearchIcon />
              </IconButton>
            </Tooltip>
          </InputAdornment>
        }
        label="Buscar reportes"
      />
    </FormControlGeneral>
  );
});

SearchGeneral.displayName = "SearchGeneral";