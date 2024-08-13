import React from "react";
import {
  Box,
  Text,
} from "@/src/styles";
import { PropsGeneralIndicatorsSection } from "./interfaces";

export const GeneralIndicatorSection = ({
  TotalRecibidasIVR,
  TRANSFERIDASIVR,
  AUTOATENDIDAS_IVR,
  ABANDONADAS_IVR,
  ILLAIVR,
  ILLATOTAL,
}: PropsGeneralIndicatorsSection) => {
  return (
    <>
      <Box
        height="auto"
        flexDirection="column"
        gap="0.875rem"
        backgroundolor="#009A44"
        radius="6px"
        padding="10px"
        alignitems="center"
        boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
      >
        <Text fontSize="1.25rem" color="#fff" fontWeight="300">
          Totales recibidas
        </Text>
        <Text color="#fff" fontSize="2rem" aligntems="center" fontWeight="600">
          {TotalRecibidasIVR}
        </Text>
      </Box>
      <Box
        height="auto"
        flexDirection="column"
        gap="0.875rem"
        backgroundolor="#009A44"
        radius="6px"
        padding="10px"
        alignitems="center"
        boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
      >
        <Text fontSize="1.25rem" color="#fff" fontWeight="300">
          Transferidas a ACD
        </Text>
        <Text color="#fff" fontSize="2rem" aligntems="center" fontWeight="600">
          {TRANSFERIDASIVR}
        </Text>
      </Box>
      <Box
        height="auto"
        flexDirection="column"
        gap="0.875rem"
        backgroundolor="#009A44"
        radius="6px"
        padding="10px"
        alignitems="center"
        boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
      >
        <Text fontSize="1.25rem" color="#fff" fontWeight="300">
          Atendidas en IVR
        </Text>
        <Text color="#fff" fontSize="2rem" aligntems="center" fontWeight="600">
          {AUTOATENDIDAS_IVR}
        </Text>
      </Box>
      <Box
        height="auto"
        flexDirection="column"
        gap="0.875rem"
        backgroundolor="#009A44"
        radius="6px"
        padding="10px"
        alignitems="center"
        boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
      >
        <Text fontSize="1.25rem" color="#fff" fontWeight="300">
          Abandonadas en IVR
        </Text>
        <Text color="#fff" fontSize="2rem" aligntems="center" fontWeight="600">
          {ABANDONADAS_IVR}
        </Text>
      </Box>
      <Box
        height="auto"
        flexDirection="column"
        gap="0.875rem"
        backgroundolor="#009A44"
        radius="6px"
        padding="10px"
        alignitems="center"
        boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
      >
        <Text fontSize="1.25rem" color="#fff" fontWeight="300">
          % ILLA IVR
        </Text>
        <Text color="#fff" fontSize="2rem" aligntems="center" fontWeight="600">
          {ILLAIVR}
        </Text>
      </Box>
      <Box
        height="auto"
        flexDirection="column"
        gap="0.875rem"
        backgroundolor="#009A44"
        radius="6px"
        padding="10px"
        alignitems="center"
        boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
      >
        <Text fontSize="1.25rem" color="#fff" fontWeight="300">
          % ILLA Total
        </Text>
        <Text color="#fff" fontSize="2rem" aligntems="center" fontWeight="600">
          {ILLATOTAL}
        </Text>
      </Box>
    </>
  );
};
