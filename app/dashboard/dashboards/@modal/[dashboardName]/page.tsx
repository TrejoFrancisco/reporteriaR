"use client";

import { Box, Container, Indicator, Text } from "@/src/styles";
import Modal from "@mui/material/Modal";
import { ProgressCircle } from "@/src/ProgressCircle";
export default function DashboardView() {
  return (
    <Modal open={true}>
      <Container
        overflow="auto"
        flexDirection="column"
        justify="start"
        backgroundolor="rgb(245, 245, 246)"
        gap="1rem"
      >
        <Text
          fontSize="1.5rem"
          color="#5B5B5E"
          height="auto"
          wspace="normal"
          aligntems="center"
          display="flex"
          padding="20px 0px"
          textAlign="center"
        >
          Miércoles 17 de abril 2024
        </Text>
        <Container
          display="grid"
          height="auto"
          columns="repeat(auto-fit, minmax(200px, 230px))"
          gap="1rem"
          justify="center"
        >
          <Box
            height="auto"
            flexDirection="column"
            gap="1rem"
            backgroundolor="#009A44"
            radius="6px"
            padding="10px 10px"
            alignitems="center"
            boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
          >
            <Text fontSize="1.25rem" color="#fff" fontWeight="300">
              Total recibidas
            </Text>
            <Text
              color="#fff"
              fontSize="2.5rem"
              aligntems="center"
              fontWeight="600"
            >
              59,533
            </Text>
          </Box>

          <Box
            height="auto"
            flexDirection="column"
            gap="1rem"
            backgroundolor="#009A44"
            radius="6px"
            padding="10px"
            alignitems="center"
            boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
          >
            <Text fontSize="1.25rem" color="#fff" fontWeight="300">
              Tranferidas a ACD
            </Text>
            <Text
              color="#fff"
              fontSize="2.5rem"
              aligntems="center"
              fontWeight="600"
            >
              50,130
            </Text>
          </Box>
          <Box
            height="auto"
            flexDirection="column"
            gap="1rem"
            backgroundolor="#009A44"
            radius="6px"
            padding="10px"
            alignitems="center"
            boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
          >
            <Text fontSize="1.25rem" color="#fff" fontWeight="300">
              Atendidas en IVR
            </Text>
            <Text
              color="#fff"
              fontSize="2.5rem"
              aligntems="center"
              fontWeight="600"
            >
              11,378
            </Text>
          </Box>

          <Box
            height="auto"
            flexDirection="column"
            gap="1rem"
            backgroundolor="#009A44"
            radius="6px"
            padding="10px"
            alignitems="center"
            boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
          >
            <Text fontSize="1.25rem" color="#fff" fontWeight="300">
              Abandonadas en IVR
            </Text>
            <Text
              color="#fff"
              fontSize="2.5rem"
              aligntems="center"
              fontWeight="600"
            >
              2,860
            </Text>
          </Box>

          <Box
            height="auto"
            flexDirection="column"
            gap="1rem"
            backgroundolor="#009A44"
            radius="6px"
            padding="10px"
            alignitems="center"
            boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
          >
            <Text fontSize="1.25rem" color="#fff" fontWeight="300">
              % ILLA IVR
            </Text>
            <Text
              color="#fff"
              fontSize="2.5rem"
              aligntems="center"
              fontWeight="600"
            >
              82.07%
            </Text>
          </Box>

          <Box
            height="auto"
            flexDirection="column"
            gap="1rem"
            backgroundolor="#009A44"
            radius="6px"
            padding="10px"
            alignitems="center"
            boxShadow="rgba(36, 138, 1, 0.16) 0px 2px 2px, rgba(36, 138, 1, 0.17) 0px 2px 4px, rgba(36, 138, 1, 0.18) 0px 4px 8px, rgba(36, 138, 1, 0.19) 0px 8px 16px"
          >
            <Text fontSize="1.25rem" color="#fff" fontWeight="300">
              % ILLA TOTAL
            </Text>
            <Text
              color="#fff"
              fontSize="2.5rem"
              aligntems="center"
              fontWeight="600"
            >
              70.01%
            </Text>
          </Box>
        </Container>

        <Container
          height="auto"
          display="grid"
          columns="repeat(auto-fill, minmax(240px, 1fr))"
          gridColumnsBp1="24% 50% 24%"
          justify="space-between"
          justifyitems="center"
          padding="20px"
        >
          <Container
            height="auto"
            backgroundolor="#fff"
            boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
            radius="6px"
            padding="16px"
            // flexDirection="column"
            gap="1rem"
            // maxwidth="340px"
            // flexWrap="wrap"
            // heightBp1="370px"
            display="grid"
            columns="repeat(auto-fit, minmax(155px, 1fr))"
          >
            <Box
              height="auto"
              gap="12px"
              width="auto"
              flexDirection="column"
            >
              <Text fontWeight="600" fontSize="0.75rem">
                Total de agentes conectados
              </Text>
              <Indicator
                width="75px"
                radius="50%"
                aspectratio="1 / 1"
                backgroundolor="#009A44"
                color="#fff"
                fontWeight="600"
                fontsize="1.25rem"
              >
                650
              </Indicator>
            </Box>
            <ProgressCircle
              color="rgb(12, 116, 228)"
              progress={75}
              size={75}
              title="Agentes en llamada"
              text="480"
              backgroundcolor="rgba(12, 116, 228, 0.2)"
            />

            <ProgressCircle
              color="rgb(0, 154, 68)"
              progress={20}
              size={75}
              title="Agentes Disponibles"
              text="120"
              backgroundcolor="rgba(0, 154, 67, 0.2)"
            />

            <ProgressCircle
              color="rgb(241, 57, 59)"
              progress={15}
              size={75}
              title="Agentes no disponibles"
              text="80"
              backgroundcolor="rgba(241, 57, 60, 0.2)"
            />
            <ProgressCircle
              color="rgb(142, 58, 128)"
              progress={0}
              size={75}
              title="Agentes Out/RRSS"
              text="0"
              backgroundcolor="rgba(142, 58, 128, 0.2)"
            />

            <ProgressCircle
              color="rgb(0, 178, 169)"
              progress={0}
              size={75}
              title="Llamadas en Hold"
              text="0"
              backgroundcolor="rgba(0, 178, 169, 0.2)"
            />
          </Container>

          <Container backgroundolor="yellow" height="auto">
            1
          </Container>

          <Container backgroundolor="blue" height="auto">
            3
          </Container>
        </Container>
      </Container>
    </Modal>
  );
}
