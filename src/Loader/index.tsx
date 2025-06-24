import { Backdrop, CircularProgress } from "@mui/material";
import React from "react";

export const Loader = () => {
  return (
    <Backdrop open={true} sx={{ color: "#fff", zIndex: 5 }}>
      <CircularProgress color="inherit" />
    </Backdrop>
  );
};
