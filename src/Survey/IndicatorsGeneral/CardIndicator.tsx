import React from "react";
import WarningIcon from "@mui/icons-material/Warning";

export const CardIndicator = () => {
  return (
    <div className="p-6 bg-white shadow-lg flex flex-col items-center gap-1 w-72 rounded-md">
      <span className="w-16 h-16 bg-[#1b2f6b] flex items-center justify-center rounded-full shadow-lg mb-5">
        <WarningIcon
          fontSize="medium"
          sx={{
            color: "#fff",
          }}
        />
      </span>
      <h3 className="font-semibold text-4xl">120</h3>
      <span className="block text-xl">Riesgo</span>
    </div>
  );
};
