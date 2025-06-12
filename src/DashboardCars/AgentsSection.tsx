import {
  Box,
  Indicator,
  Text,
  TextPulse,
  backgroundAnimation,
} from "@/src/styles";
import { ProgressCircle } from "@/src/ProgressCircle";
import { PropsAgentsSection } from "./interfaces";

export const AgentsSection = ({
  Protocolo,
  TotalDeAgentesConectados,
  AgentesEnLlamada,
  AgentesDisponibles,
  AgentesNoDisponibles,
  AgentesRRSS,
  Disponibilidad,
  LlamadasEnHold,
}: PropsAgentsSection) => {
  const calculateAgentPercent = (valueToCalculate: number) => {
    const resultPercent = (AgentesDisponibles / TotalDeAgentesConectados) * 100;
  };

  return (
    <>
      <Box
        display="flex"
        justify="center"
        alignitems="center"
        width="100%"
        flexDirection="column"
        gap="0.5rem"
        height="auto"
        gridareaBp2="1 / 1 / 2 / 3"
      >
        <Text fontSize="0.875rem" fontWeight="600">
          Protocolo
        </Text>
        <Text
          textAlign="center"
          width="180px"
          padding="1rem 0"
          height="auto"
          backgroundcolor={
            Protocolo === "CONTINGENCIA"
              ? "rgb(241, 57, 59)"
              : "rgb(0, 154, 68)"
          }
          borderradius="2rem"
          color="#fff"
          fontWeight="600"
          fontSize="1.5rem"
          animationName={Protocolo === "Contingencia" ? TextPulse : ""}
          animationControl="5s ease 0s infinite normal none"
        >
          {Protocolo}
        </Text>
      </Box>
      <Box
        height="auto"
        gap="12px"
        width="160px"
        flexDirection="column"
        display="flex"
        justify="center"
        alignitems="center"
      >
        <Text fontWeight="600" fontSize="0.75rem">
          Total de agentes conectados
        </Text>
        <Indicator
          width="72px"
          radius="50%"
          aspectratio="1 / 1"
          backgroundcolor="#009A44"
          color="#fff"
          fontWeight="600"
          fontsize="1.25rem"
          display="flex"
          justify="center"
          alignitems="center"
          height="100%"
        >
          {TotalDeAgentesConectados}
        </Indicator>
      </Box>
      <ProgressCircle
        color="rgb(12, 116, 228)"
        width="160px"
        progress={AgentesEnLlamada as number}
        size={72}
        title="Agentes en llamada"
        text={AgentesEnLlamada?.toString() as string}
        backgroundcolor="rgba(12, 116, 228, 0.2)"
      />
      <ProgressCircle
        width="160px"
        color="rgb(0, 154, 68)"
        progress={20}
        size={72}
        title="Agentes Disponibles"
        text="120"
        backgroundcolor="rgba(0, 154, 67, 0.2)"
      />
      <ProgressCircle
        width="160px"
        color="rgb(241, 57, 59)"
        progress={15}
        size={72}
        title="Agentes no disponibles"
        text="80"
        backgroundcolor="rgba(241, 57, 60, 0.2)"
      />
      <ProgressCircle
        width="160px"
        color="rgb(142, 58, 128)"
        progress={0}
        size={72}
        title="Agentes Out/RRSS"
        text="0"
        backgroundcolor="rgba(142, 58, 128, 0.2)"
      />
      <ProgressCircle
        width="160px"
        color="rgb(0, 178, 169)"
        progress={0}
        size={72}
        title="Llamadas en Hold"
        text="0"
        backgroundcolor="rgba(0, 178, 169, 0.2)"
      />
      <Box
        flexDirection="column"
        gap="0.875rem"
        height="auto"
        border="1px solid rgb(231, 232, 232)"
        radius="6px"
        padding="0.5rem"
        gridareaBp2="5 / 1 / 6 / 3"
        display="flex"
        justify="center"
        alignitems="center"
        width="100%"
      >
        <Text fontSize="0.75rem" fontWeight="600">
          Disponibilidad
        </Text>
        <Text
          textAlign="center"
          width="165px"
          height="auto"
          borderradius="2rem"
          color="rgb(0, 154, 68)"
          fontWeight="600"
          fontSize="1.25rem"
        >
          80.56%
        </Text>
      </Box>
    </>
  );
};
