"use client";

import { useSession } from "next-auth/react";
import { DateTime } from "luxon";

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
import { Dashboard } from "./interfaces";
import { getDataDashboard } from "../services/api/dashboards";
import { GeneralIndicatorSection } from "./GeneralIndicatorSection";

export default function DashboardCars() {
  const { data: session } = useSession();

  const [dataDashboard, setDataDashboard] = useState<Dashboard | null>(null);
  const [protocol, setProtocol] = useState("Contingencia");

  const dataDashboardIVR = {
    dataIVR: [
      { id: 1, text: "Total recibidas", value: 59533 },
      { id: 2, text: "Transferidas a ACD", value: 50130 },
      { id: 3, text: "Atendidas en IVR", value: 50130 },
      { id: 4, text: "Abandonadas en IVR", value: 2860 },
      { id: 5, text: "% ILLA IVR", value: "83.32%" },
      { id: 6, text: "% ILLA Total", value: "90.42%" },
    ],

    protocolo: "NORMAL",

    TotalDeAgentesConectados: 602,

    Disponibilidad: 85.27,

    agentes: [
      { id: 1, tiulo: "Agentes en llamada", valor: 460, porcentaje: 80 },
      { id: 2, tiulo: "Agentes Disponibles", valor: 120, porcentaje: 15 },
      { id: 3, tiulo: "Agentes no disponibles", valor: 60, porcentaje: 8 },
      { id: 4, tiulo: "Agentes no disponibles", valor: 60, porcentaje: 8 },
      { id: 5, tiulo: "Agentes Out/RRSS", valor: 0, porcentaje: 0 },
      { id: 6, tiulo: "LLamadas en Hold", valor: 0, porcentaje: 0 },
    ],

    illaACD: 80,

    infoACD: [
      { id: 1, title: "Atendidas ACD", valor: 29231 },
      { id: 2, title: "Abandonadas ACD", valor: 1714 },
      { id: 3, title: "Tranferidas a encuestas", valor: 26231 },
    ],

    llamadasPorSkills: [
      { id: 1, Title: "Seguimiento Solicitud", value: 3248, percent: 100 },
      { id: 2, Title: "Afectación al suministro", value: 3169, percent: 95 },
      { id: 3, Title: "Afectación Sin Luz total", value: 2034, percent: 90 },
      { id: 4, Title: "Saldos y pagos", value: 1543, percent: 49 },
      { id: 5, Title: "Ejectutivo directo", value: 1262, percent: 45 },
      { id: 6, Title: "Contrataciones", value: 1219, percent: 39 },
      { id: 7, Title: "Hotline", value: 1092, percent: 30 },
      { id: 8, Title: "Riesgos peligros", value: 980, percent: 28 },
      { id: 9, Title: "Solicitud Serv Gral", value: 722, percent: 25 },
      { id: 10, Title: "Afectación intermitente", value: 596, percent: 15 },
      { id: 11, Title: "Contigencia", value: 108, percent: 3 },
      { id: 12, Title: "Sin información WS", value: 26, percent: 2 },
      { id: 13, Title: "Sin info skill", value: 0, percent: 0 },
      { id: 14, Title: "Clientes Distinguidos", value: 0, percent: 0 },
    ],

    infoLLamadas: [
      {id: 1, title: "Llamadas en cola", valor: "0"},
      {id: 2, title: "Tiempo maximo de llamadas en cola", valor: "00:07"},
      {id: 3, title: "Duracion de llamdas (Promedio)", valor: "03:40"},

    ],

    nivelServicio: 81.56,
    
    indicatorsON: [
      { id: 1, text: "Flujos alternos", on: false },
      { id: 2, text: "Ejecutivo Directo", on: false },
      { id: 3, text: "Fenómeno natural", on: false },
      { id: 4, text: "Q01 Directo", on: true },
      { id: 5, text: "Seguimiento solicitudes directo", on: false },
      { id: 6, text: "Automatización 1", on: true },
      { id: 7, text: "Automatización 2", on: false },
    ],
  };

  const getAllInfoReport = async () => {
    const response = await getDataDashboard(
      session?.user.access_token as string
    );
    if (response) {
      setDataDashboard(response);
      return;
    }
  };
  useEffect(() => {
    if (session?.user.access_token) {
      getAllInfoReport();
      const interval = setInterval(getAllInfoReport, 300000);
      return () => clearInterval(interval);
    }
  }, [session?.user.access_token]);

  return (
    <Modal open={true} sx={{ zIndex: "3" }}>
      <Container
        overflow="auto"
        flexDirection="column"
        justify="start"
        backgroundolor="rgb(245, 245, 246)"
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
            {DateTime.fromISO(dataDashboard?.Fecha as string, { zone: "utc" })
              .setLocale("es")
              .toFormat("cccc d 'de' LLLL yyyy HH:mm:ss")}
          </Text>
        </Box>

        <Container
          display="grid"
          height="auto"
          columns="repeat(auto-fit, minmax(200px, 220px))"
          gap="1rem"
          justify="center"
        >
          <GeneralIndicatorSection
            ABANDONADAS_IVR={dataDashboard?.ABANDONADAS_IVR}
            AUTOATENDIDAS_IVR={dataDashboard?.AUTOATENDIDAS_IVR}
            ILLAIVR={dataDashboard?.ILLAIVR}
            ILLATOTAL={dataDashboard?.ILLATOTAL}
            TRANSFERIDASIVR={dataDashboard?.TRANSFERIDASIVR}
            TotalRecibidasIVR={dataDashboard?.TotalRecibidasIVR}
          />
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
            backgroundolor="#fff"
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
                  protocol === "Contingencia"
                    ? "rgb(241, 57, 59)"
                    : "rgb(0, 154, 68)"
                }
                borderradius="2rem"
                color="#fff"
                fontWeight="600"
                fontSize="1.5rem"
                animationName={protocol === "Contingencia" ? TextPulse : ""}
                animationControl="5s ease 0s infinite normal none"
              >
                {protocol}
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
              width="160px"
              progress={75}
              size={72}
              title="Agentes en llamada"
              text="480"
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
          </Container>

          <Container
            radius="6px"
            height="auto"
            backgroundolor="#fff"
            padding="1.5rem"
            boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
            flexWrap="wrap"
            justify="space-around"
            gap="1rem"
          >
            <Container widthBp1="195px" flexWrap="wrap" gap="1rem">
              <ProgressCircle
                color="rgb(0, 154, 68)"
                progress={80}
                size={100}
                title="ILLA ACD"
                text="80%"
                backgroundcolor="rgba(0, 154, 67, 0.2)"
                fontSize="1.75rem"
                titleFontSize="1.25rem"
              />

              <Box
                height="auto"
                backgroundolor="rgb(0, 154, 68)"
                gap="0.5rem"
                radius="6px"
                padding="0.5rem"
                flexDirection="column"
              >
                <Text color="#fff">Atendidas ACD</Text>
                <Text color="#fff" fontSize="2.5rem" fontWeight="600">
                  29,231
                </Text>
              </Box>

              <Box
                height="auto"
                backgroundolor="rgb(241, 57, 59)"
                gap="0.5rem"
                radius="6px"
                padding="0.5rem"
                flexDirection="column"
              >
                <Text color="#fff">Abandonados ACD</Text>
                <Text color="#fff" fontSize="2.5rem" fontWeight="600">
                  1,714
                </Text>
              </Box>
              <Box
                height="auto"
                backgroundolor="rgb(142, 58, 128)"
                gap="0.5rem"
                radius="6px"
                padding="0.5rem"
                flexDirection="column"
              >
                <Text color="#fff" textAlign="center">
                  Transferidas a encuesta
                </Text>
                <Text color="#fff" fontSize="2.5rem" fontWeight="600">
                  26,231
                </Text>
              </Box>
            </Container>
            <ListProgress />
          </Container>

          <Container
            height="auto"
            justify="space-around"
            flexWrap="wrap"
            gap="1rem"
          >
            <Box
              maxwidth="220px"
              backgroundolor="#fff"
              radius="6px"
              boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
              flexwrap="wrap"
              padding="1rem"
              gap="1rem"
            >
              <Box
                height="auto"
                gap="0.5rem"
                radius="6px"
                padding="0.5rem"
                flexDirection="column"
                border="1px solid rgb(12, 116, 228)"
              >
                <Text
                  color="rgb(12, 116, 228)"
                  fontWeight="600"
                  fontSize="0.875rem"
                >
                  Llamadas en cola
                </Text>
                <Text
                  color="rgb(12, 116, 228)"
                  fontSize="2.25rem"
                  fontWeight="600"
                >
                  0
                </Text>
              </Box>

              <Box
                height="auto"
                gap="0.5rem"
                radius="6px"
                padding="0.5rem"
                flexDirection="column"
                border="1px solid rgb(0, 154, 68)"
              >
                <Text
                  color="rgb(0, 154, 68)"
                  fontWeight="600"
                  textAlign="center"
                  fontSize="0.875rem"
                >
                  Tiempo máximo de llamadas en cola
                </Text>
                <Text
                  color="rgb(0, 154, 68)"
                  fontSize="2.25rem"
                  fontWeight="600"
                >
                  00:07
                </Text>
              </Box>

              <Box
                height="auto"
                gap="0.5rem"
                radius="6px"
                padding="0.5rem"
                flexDirection="column"
                border="1px solid rgb(142, 58, 128)"
              >
                <Text
                  color="rgb(142, 58, 128)"
                  fontWeight="600"
                  textAlign="center"
                  fontSize="0.875rem"
                >
                  Duración de llamada (Promedio)
                </Text>
                <Text
                  color="rgb(142, 58, 128)"
                  fontSize="2.25rem"
                  fontWeight="600"
                >
                  03:40
                </Text>
              </Box>

              <Gauge value={81.56} />
            </Box>
            <Box
              maxwidth="180px"
              backgroundolor="#fff"
              border="6px"
              boxShadow="rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
              gap="1rem"
              flexwrap="wrap"
              radius="6px"
              padding="1rem"
            >
              {/* {dataDashboard.indicatorsON.map((indicator) => (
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
              ))} */}
            </Box>
          </Container>
        </Container>
      </Container>
    </Modal>
  );
}
