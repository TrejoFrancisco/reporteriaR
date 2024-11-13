import React from "react";
import InsertChartIcon from "@mui/icons-material/InsertChart";

export const HeaderFenomeno = () => {
  return (
    <div className="flex items-center flex-col gap-4 w-full content-center md:flex-row">
      <InsertChartIcon
        sx={{
          backgroundColor: "rgb(91, 160, 195, 0.2)",
          padding: 1,
          width: 70,
          height: 70,
          borderRadius: "6px",
          color: "rgb(91, 160, 195)",
        }}
      />
      <div className="flex flex-col gap-2 items-center ">
        <span className="block text-2xl font-semibold text-start">
          Fenómeno natural
        </span>

        <span className="block text-start text-gray-500">
          Se muestran la automitzación
        </span>
      </div>
    </div>
  );
};
