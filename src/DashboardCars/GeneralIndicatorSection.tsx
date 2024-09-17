import React from "react";
import { Box, Text } from "@/src/styles";
import { DataIVR } from "./interfaces";
import { formatNumberWithCommas } from "../utils/formatNumber";

export const GeneralIndicatorSection = ({ id, text, value }: DataIVR) => {
  return (
 
      <Box
        height="auto"
        flexDirection="column"
        gap="0.875rem"
        backgroundcolor="#009A44"
        radius="6px"
        padding="10px"
        alignitems="center"
        boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
      >
        <Text fontSize="1.25rem" color="#fff" fontWeight="300">
          {text}
        </Text>
        <Text color="#fff" fontSize="2rem" aligntems="center" fontWeight="600">
           {typeof value === "number" ? formatNumberWithCommas(value):  value}
        </Text>
      </Box>

  );
};
