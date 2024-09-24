"use client";

import { useSession } from "next-auth/react";
import {
  Box,
  Container,
  Indicator,
  Text,
  TextPulse,
  backgroundAnimation,
} from "@/src/styles";
import Modal from "@mui/material/Modal";
import { ProgressCircle } from "@/src/ProgressCircle";
import { ListProgress } from "@/src/ListProgress";
import { useEffect, useState } from "react";
import Gauge from "@/src/Gauge";
import Image from "next/image";
import logoCfe from "@/src/images/logoCFE.png";
import { IVRData } from "./interfaces";
import { getDataDashboard } from "../services/api/dashboards";
import { GeneralIndicatorSection } from "./GeneralIndicatorSection";
import { backgroundACD, colorAgentes, llamadaColor } from "./utils";
import { formatNumberWithCommas } from "../utils/formatNumber";

export default function DashboardCars() {
  const { data: session } = useSession();

  const [dataDashboard, setDataDashboard] = useState<IVRData | null>(null);
  const [isFetching, setIsFetching] = useState(false);

  const getAllInfoDashboard = async () => {

    if (isFetching) return;

    setIsFetching(true);
    const response = await getDataDashboard(
      session?.user.access_token as string
    );

    if (response) {
      setDataDashboard(response);
      return;
    }

    setIsFetching(false);
  };

  useEffect(() => {
    if (session?.user.access_token) {
      getAllInfoDashboard();
      const interval = setInterval(getAllInfoDashboard, 100000);
      return () => clearInterval(interval);
    }
  }, [session?.user.access_token]);

  return (
    <Modal open={true} sx={{ zIndex: "3" }}>
      <Container
        overflow="auto"
        flexDirection="column"
        justify="start"
         backgroundcolor="rgb(245, 245, 246)"
        gap="1rem"
        padding="0 1rem"
      >
        <Box height="auto" justify="space-between" flexwrap="wrap" gap="1rem">
          <Image
            src={logoCfe}
            alt="logo-cfe"
            style={{
              margin: "8px 0 0 0",
              width: "100%",
              height: "auto",
              maxWidth: "240px",
            }}
          />
          <Text
            fontWeight="600"
            width="100%"
            backgroundcolor="#fff"
            fontSize="2rem"
            color="#009A44"
            wspace="normal"
            aligntems="center"
            display="flex"
            justify="center"
            textAlign="center"
            height="60px"
            padding="0 1rem"
            borderradius="6px"
            maxwidth="500px"
            borderbottom="5px solid #009A44"
            boxshadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
          >
            Operación CARS
          </Text>
          <Text
            fontSize="1.25rem"
            color="#5B5B5E"
            wspace="normal"
            aligntems="center"
            display="flex"
            textAlign="center"
            height="60px"
            padding="0 1rem"
            borderradius="6px"
          >
            {dataDashboard?.fecha}
          </Text>
        </Box>

        <Container
          display="grid"
          height="auto"
          columns="repeat(auto-fit, minmax(200px, 220px))"
          gap="1rem"
          justify="center"
        >
          {dataDashboard?.dataIVR.map((ivr) => (
            <GeneralIndicatorSection key={ivr.id} {...ivr} />
          ))}
        </Container>

        <Container
          height="auto"
          display="grid"
          gridColumnsBp1="25% 43% 30%"
          justify="space-between"
          justifyitems="center"
          gap="1rem"
        >
          <Container
            height="auto"
             backgroundcolor="#fff"
            boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
            radius="6px"
            padding="16px"
            flexWrap="wrap"
            rowgap="1rem"
            justifyitems="center"
          >
            <Box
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
                  dataDashboard?.protocolo === "CONTINGENCIA"
                    ? "rgb(241, 57, 59)"
                    : "rgb(0, 154, 68)"
                }
                borderradius="2rem"
                color="#fff"
                fontWeight="600"
                fontSize="1.5rem"
                animationName={
                  dataDashboard?.protocolo === "CONTINGENCIA" ? TextPulse : ""
                }
                animationControl="5s ease 0s infinite normal none"
              >
                {dataDashboard?.protocolo}
              </Text>
            </Box>
            <Box height="auto" gap="12px" width="160px" flexDirection="column">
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
              >
                {dataDashboard?.TotalDeAgentesConectados}
              </Indicator>
            </Box>

            {dataDashboard?.agentes.map((agente) => (
              <ProgressCircle
                key={agente.id}
                width="160px"
                progress={agente.porcentaje}
                size={72}
                title={agente.tiulo}
                text={`${agente.valor}`}
                {...colorAgentes(agente.id)}
              />
            ))}
            <Box
              flexDirection="column"
              gap="0.875rem"
              height="auto"
              border="1px solid rgb(231, 232, 232)"
              radius="6px"
              padding="0.5rem"
              gridareaBp2="5 / 1 / 6 / 3"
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
                {dataDashboard?.Disponibilidad}%
              </Text>
            </Box>
          </Container>

          <Container
            radius="6px"
            height="auto"
             backgroundcolor="#fff"
            padding="1.5rem"
            boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
            flexWrap="wrap"
            justify="space-around"
            gap="1rem"
          >
            <Container widthBp1="195px" flexWrap="wrap" gap="1rem">
              <ProgressCircle
                color="rgb(0, 154, 68)"
                progress={dataDashboard?.illaACD ?? 0}
                size={100}
                title="ILLA ACD"
                text={`${dataDashboard?.illaACD}%`}
                backgroundcolor="rgba(0, 154, 67, 0.2)"
                fontSize="1.5rem"
                titleFontSize="1.25rem"
              />

              {dataDashboard?.infoACD.map((acd) => (
                <Box
                  key={acd.id}
                  height="auto"
                  gap="0.5rem"
                  radius="6px"
                  padding="0.5rem"
                  flexDirection="column"
                  {...backgroundACD(acd.id)}
                >
                  <Text color="#fff">{acd.title}</Text>
                  <Text color="#fff" fontSize="2.5rem" fontWeight="600">
                    {formatNumberWithCommas(acd.valor)}
                  </Text>
                </Box>
              ))}
            </Container>
            <ListProgress data={dataDashboard?.llamadasPorSkills} />
          </Container>

          <Container
            height="auto"
            justify="space-around"
            flexWrap="wrap"
            gap="1rem"
          >
            <Box
              maxwidth="220px"
              backgroundcolor="#fff"
              radius="6px"
              boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
              flexwrap="wrap"
              padding="1rem"
              gap="1rem"
            >
              {dataDashboard?.infoLLamadas.map((llamada) => (
                <Box
                  key={llamada.id}
                  height="auto"
                  gap="0.5rem"
                  radius="6px"
                  padding="0.5rem"
                  flexDirection="column"
                  border={`1px solid ${llamadaColor(llamada.id)}`}
                >
                  <Text
                    color={llamadaColor(llamada.id)}
                    fontWeight="600"
                    fontSize="0.875rem"
                    textAlign="center"
                  >
                    {llamada.title}
                  </Text>
                  <Text
                    color={llamadaColor(llamada.id)}
                    fontSize="2.25rem"
                    fontWeight="600"
                  >
                    {llamada.valor}
                  </Text>
                </Box>
              ))}
              <Gauge value={dataDashboard?.nivelServicio ?? 0} />
            </Box>
            <Box
              maxwidth="180px"
              backgroundcolor="#fff"
              border="6px"
              boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
              gap="1rem"
              flexwrap="wrap"
              radius="6px"
              padding="1rem"
            >
              {dataDashboard?.indicatorsON.map((indicator) => (
                <Text
                  key={indicator.id}
                  width="136px"
                  border={"1px solid rgb(192, 192, 192)"}
                  color={"rgb(186, 186, 186)"}
                  height="auto"
                  padding="0.5rem"
                  borderradius="6px"
                  textAlign="center"
                  fontWeight="600"
                  animationName={indicator.on ? backgroundAnimation : ""}
                  animationControl="3s cubic-bezier(0.68, -0.6, 0.32, 1.6) 0s infinite normal forwards"
                >
                  {indicator.text}
                </Text>
              ))}
            </Box>
          </Container>
        </Container>
      </Container>
    </Modal>
  );
}
