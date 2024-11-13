import React from "react";
import { Box, Text } from "@/src/styles";
import { DataIVR } from "./interfaces";
import { formatNumberWithCommas } from "../utils/formatNumber";

export const GeneralIndicatorSection = ({ id, text, value }: DataIVR) => {
  return (
    
    <div className="h-auto flex flex-col gap-3 bg-green-600 rounded-md p-2 items-center shadow-md shadow-green-200 lg:col-span-4 w-full xl:col-span-2">
      <Text fontSize="1.25rem" color="#fff" fontWeight="300">
        {text}
      </Text>
      <Text color="#fff" fontSize="1.875rem" aligntems="center" fontWeight="600">
        {typeof value === "number" ? formatNumberWithCommas(value) : value}
      </Text>
    </div>
  );
};
