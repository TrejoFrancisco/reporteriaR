"use client"

import React from 'react'
import { FormControlGeneral } from '../styles';
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";

export const SearchGeneral = () => {

  
  return (
    <FormControlGeneral variant="outlined" style={{ width: "100%" }}>
    <InputLabel htmlFor="outlined-adornment-text">
      Buscar reportes
    </InputLabel>
    <OutlinedInput
      id="outlined-adornment-text"
      type="search"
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
            <IconButton 
            // onClick={() => getListReport()}
            >
              <SearchIcon />
            </IconButton>
          </Tooltip>
        </InputAdornment>
      }
      label="Buscar reportes"
    />
  </FormControlGeneral>
  )
}
