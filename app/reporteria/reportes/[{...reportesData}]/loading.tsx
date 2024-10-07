"use client"

import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";

export default function Loading() {
  return (
    <Backdrop open={true} sx={{ color: "#fff", zIndex: 5 }}>
      <CircularProgress color="inherit" />
    </Backdrop>
  );
}
