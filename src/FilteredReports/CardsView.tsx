import React from "react";
import Grow from "@mui/material/Grow";

import { Box, Container, Text } from "@/src/styles";

import { PropsCardReports } from "./interfaces";

export const CardsView = ({ filteredDataReport }: PropsCardReports) => {
  return (
    <Container
      display="grid"
      padding="24px"
      columns="repeat(auto-fit, minmax(230px, 320px))"
      gap="16px"
      gridautorows="min-content"
      displayBp1="none"
      placeitems="center"
      height="auto"
    >
      {/* {filteredDataReport?.map((report, index) => (
        <Grow
          key={index}
          in={true}
          style={{ transformOrigin: "0 0 0" }}
          {...{ timeout: index * 400 }}
        >
          <Box
            padding="8px"
             backgroundcolor="#fff"
            width="100%"
            height="100%"
            radius="6px"
            boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
            bordertop="3px solid #5BA0C3"
            flexDirection="column"
            gap="10px"
          >
            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Dia:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.DIA}
              </Text>
            </Box>
            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Auto-Atendidas IVR:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.AUTOATENDIDAS_IVR}
              </Text>
            </Box>
            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Abandonadas IVR:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.ABANDONADAS_IVR}
              </Text>
            </Box>
            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Recibidas VDN:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.RECIBIDAS_VDN ?? "sin dato"}
              </Text>
            </Box>
            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Abandono en VDN:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.ABANDONO_EN_VDN ?? "sin dato"}
              </Text>
            </Box>

            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Tranferidas a skill:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.TRANSFERIDAS_A_SKILL ?? "sin dato"}
              </Text>
            </Box>
            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Atendidas por Agente:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.ATENDIDAS_POR_AGENTE ?? "sin dato"}
              </Text>
            </Box>
            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Abandono en skill:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.ABANDONO_EN_SKILL ?? "sin dato"}
              </Text>
            </Box>

            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Abandono en agente:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.ABANDONO_EN_AGENTE ?? "sin dato"}
              </Text>
            </Box>

            <Box height="auto" flexwrap="wrap" justify="space-between">
              <Text fontSize="0.75rem" color="#b5b5b5">
                Abandono total en ACD:
              </Text>
              <Text fontSize="0.75rem" fontWeight="600">
                {report.ABANDONO_TOTAL_EN_ACD ?? "sin dato"}
              </Text>
            </Box>
          </Box>
        </Grow>
      ))} */}
    </Container>
  );
};
