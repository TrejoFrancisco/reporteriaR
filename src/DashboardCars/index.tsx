"use client";

import Image from "next/image";
import clsx from "clsx";
import { useSession } from "next-auth/react";
import { Box, Indicator, Text } from "@/src/styles";
import Modal from "@mui/material/Modal";
import { ProgressCircle } from "@/src/ProgressCircle";
import { ListProgress } from "@/src/ListProgress";
import { useEffect, useState } from "react";
import logoCfe from "@/src/images/logoCFE.png";
import { IVRData } from "./interfaces";
import { getDataDashboard } from "../services/api/dashboards";
import { GeneralIndicatorSection } from "./GeneralIndicatorSection";
import { backgroundACD, colorAgentes, llamadaColor } from "./utils";
import { formatNumberWithCommas } from "../utils/formatNumber";
import { dataDasboard } from "../constants/dataDashboard";

export default function DashboardCars() {
  const { data: session } = useSession();
  const [dataDashboard, setDataDashboard] = useState<IVRData | null>(dataDasboard);
  const [isFetching, setIsFetching] = useState(false);

  const getAllInfoDashboard = async () => {
    if (isFetching) return;

    setIsFetching(true);

    try {
      const response = await getDataDashboard(
        session?.user.access_token as string
      );
      if (response) {
        setDataDashboard(response);
      }
    } catch (error) {
      console.error("Error al obtener datos del dashboard:", error);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    let isCancelled = false;

    const fetchData = async () => {
      if (!isCancelled) {
        await getAllInfoDashboard();
        setTimeout(fetchData, 10000);
      }
    };

    fetchData();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <Modal open={true} sx={{ zIndex: "3", overflow: "auto" }}>
      <div className="grid h-full grid-cols-1 place-items-center overflow-auto gap-3 px-3 bg-slate-50 md:grid-cols-2 lg:grid-cols-12">
        <div className="flex w-full justify-center items-center flex-wrap gap-3 md:col-span-2 lg:justify-between lg:col-span-12">
          <Image
            src={logoCfe}
            alt="logo-cfe"
            style={{
              margin: "8px 0 0 0",
              width: "100%",
              height: "auto",
              maxWidth: "232px",
            }}
          />
          <h2 className="font-semibold w-full bg-white text-3xl text-green-600 flex items-center justify-center h-12 px-4 rounded-md max-w-lg border-b-4 border-green-600 shadow-md shadow-green-200">
            Operación CARS
          </h2>
          <span className="flex text-lg text-gray-600 whitespace-normal items-center justify-center h-12 px-4 ">
            {dataDashboard?.fecha}
          </span>
        </div>

        <div className="w-full col-span-1 grid-cols-1 md:col-span-2 md:grid-cols-2 lg:col-span-12 grid lg:grid-cols-6 gap-2">
          {dataDashboard?.dataIVR.map((ivr) => (
            <GeneralIndicatorSection key={ivr.id} {...ivr} />
          ))}
        </div>

        <div className="h-auto bg-white shadow-md rounded-md flex justify-center p-4 flex-wrap items-center lg:col-span-3 gap-4 xl:col-span-4">
          <div className="flex flex-col w-full justify-center items-center gap-1 md:col-span-2 md:row-span-3">
            <span className="text-sm font-semibold">Protocolo</span>
            <span
              className={clsx(
                "w-44 text-center py-4 rounded-full text-white font-semibold text-2xl",
                {
                  "bg-green-600": dataDashboard?.protocolo === "NORMAL",
                  "bg-yellow-500": dataDashboard?.protocolo === "CONTINUIDAD",
                  "bg-red-600": dataDashboard?.protocolo === "CONTINGENCIA",
                }
              )}
            >
              {dataDashboard?.protocolo}
            </span>
          </div>
          <div
            className="flex flex-col gap-3 items-center justify-center w-40"
            // height="auto"
            // gap="12px"
            // width="160px"
            // flexDirection="column"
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
              {dataDashboard?.TotalDeAgentesConectados}
            </Indicator>
          </div>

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
              {dataDashboard?.Disponibilidad}%
            </Text>
          </Box>
        </div>

        <div className="flex flex-wrap bg-white rounded-md shadow-md p-4 w-full justify-center items-center gap-4 lg:col-span-3 xl:grid xl:grid-cols-2">
          <div className="w-full xl:col-span-2">
            <ProgressCircle
              classname="bg-red"
              color="rgb(0, 154, 68)"
              progress={dataDashboard?.illaACD ?? 0}
              size={100}
              title="ILLA ACD"
              text={`${dataDashboard?.illaACD}%`}
              backgroundcolor="rgba(0, 154, 67, 0.2)"
              fontSize="1.5rem"
              titleFontSize="1.25rem"
            />
          </div>

          <div className="flex flex-col gap-4">
            {dataDashboard?.infoACD.map((acd) => (
              <Box
                key={acd.id}
                height="auto"
                gap="0.5rem"
                radius="6px"
                padding="0.5rem"
                flexDirection="column"
                display="flex"
                justify="center"
                alignitems="center"
                width="100%"
                {...backgroundACD(acd.id)}
              >
                <Text color="#fff" textAlign="center">
                  {acd.title}
                </Text>
                <Text color="#fff" fontSize="2.5rem" fontWeight="600">
                  {formatNumberWithCommas(acd.valor)}
                </Text>
              </Box>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {dataDashboard?.infoLLamadas.map((llamada) => (
              <Box
                key={llamada.id}
                height="auto"
                gap="0.5rem"
                radius="6px"
                padding="0.5rem"
                flexDirection="column"
                display="flex"
                justify="center"
                alignitems="center"
                width="100%"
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
          </div>
        </div>

        <div className="flex rounded-md h-auto flex-wrap gap-4 md:col-span-2 md:grid md:grid-cols-3 lg:col-span-6 w-full xl:col-span-5 xl:grid xl:grid-cols-3">
          <div className="md:col-span-2 w-full">
            <ListProgress data={dataDashboard?.llamadasPorSkills} />
            <div className="w-full bg-white shadow-md rounded-md h-auto p-4">
              <span className="font-light w-full text-start block mb-4">
                Llamadas por estado
              </span>

              {dataDashboard?.llamadasEstados.map((llamada, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm">{llamada.Estado}</span>
                  <span className="text-sm font-bold text-fruit-salad-600">
                    {llamada.Cantidad}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white w-full flex rounded-md shadow-md gap-4 flex-wrap p-4 md:col-span-1 justify-center xl:col-span-1">
            {dataDashboard?.indicatorsON.map((indicator) => {
              if (indicator.id === 6 || indicator.id === 7) {
                return;
              }
              return (
                <span
                  className={clsx(
                    " h-auto p-2 rounded-md text-center font-semibold flex items-center w-full justify-center",
                    {
                      "bg-white border border-gray-300 text-gray-400":
                        !indicator.on,
                      "bg-green-600 text-white border-none shadow-md shadow-green-200":
                        indicator.on,
                    }
                  )}
                  key={indicator.id}
                >
                  {indicator.text}
                </span>
              );
            })}

            <div className="border border-gray-400 rounded-md p-2 flex flex-col justify-between items-center xl">
              <span className="text-sm">Llamadas nulas</span>
              <span className="font-semibold text-xl">
                {dataDashboard?.llamadasNulas}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
