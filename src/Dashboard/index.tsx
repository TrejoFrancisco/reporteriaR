"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import logoCfe from "@/src/images/logoCFE.png";
import { ProgressCircleLarge } from "../ProgressCircle/Large";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import ErrorOutlineOutlinedIcon from "@mui/icons-material/ErrorOutlineOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import Gauge from "@/src/Gauge";
import LinearProgress from "@mui/material/LinearProgress";
import clsx from "clsx";
import { ProgressCircleMedium } from "../ProgressCircle/Medium";
import { socket } from "../socket";
import { InfoIVR } from "./interfaces";
import { SkeletonDashboard } from "./SkeletonDashboard";

export const Dashboard = () => {
  const [dataIVR, setDataIVR] = useState<InfoIVR | null>(null);

  useEffect(() => {
    function handleDashboardData(dataIVR: InfoIVR) {
      setDataIVR(dataIVR);
    }

    socket.on("dashboard-rt", handleDashboardData);

    return () => {
      socket.off("dashboard-rt", handleDashboardData);
    };
  }, []);

  const progressCircleColor = (alert: string) => {
    const color: { [key: string]: string } = {
      BAJA: "#00bf50",
      MEDIA: "#efb100",
      ALTA: "#e7000b",
    };

    return color[alert];
  };

  return (
    <>
      {!dataIVR ? (
        <SkeletonDashboard />
      ) : (
        <div className="grid z-10 bg-gray-100 w-full h-full absolute left-0 top-0 p-6 gap-4 overflow-auto md:grid-cols-2 md:grid-rows-[112px_388px_276px_184px_556px_395px_384px] xl:grid-cols-11 xl:grid-rows-[80px_204px_140px_auto]">
          <div className="flex bg-white p-4 mb-4 justify-between items-center shadow-md w-full flex-col h-40 rounded-lg md:flex-row flex-wrap md:h-28 md:col-span-2 xl:col-span-11 xl:h-20">
            <Image src={logoCfe} alt="logo-cfe" height={48} />
            <h1 className="text-3xl font-bold text-fruit-salad-700">
              Operación CARS
            </h1>
            <div className="w-full text-center xl:w-auto flex flex-col">
              <p className="text-fruit-salad-600 ">{dataIVR?.fecha}</p>
              <span className="text-xl font-semibold">{dataIVR.hora}</span>
            </div>
          </div>

          {dataIVR?.dataIlla?.map((illa) => (
            <div
              key={illa.id}
              className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:flex-row xl:flex-wrap xl:col-span-3"
            >
              <h2 className="text-[#067538] text-2xl font-bold mb-11 w-full xl:mb-4">
                {illa.title}
              </h2>
              <ProgressCircleLarge
                width="115px"
                color={progressCircleColor(illa.alerta)}
                progress={83.43}
                backgroundcolor="#e6e6e6"
                fontSize="2.25rem"
                size={180}
                text={`${illa.porcentaje}%`}
              />

              <div className="space-y-2 w-3/4 mt-4 xl:w-3/5">
                {illa.llamadas.map((llamada) => (
                  <div
                    className="flex justify-between items-center"
                    key={llamada.id}
                  >
                    <span className="">{llamada.title}</span>
                    <span className="text-xl font-bold text-fruit-salad-600">
                      {llamada.value?.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div
            className={clsx(
              "w-full h-full  p-5 shadow-md rounded-lg flex flex-col justify-between xl:col-span-2",
              {
                "bg-green-600": dataIVR?.protocolo === "NORMAL",
                "bg-yellow-500": dataIVR?.protocolo === "CONTINUIDAD",
                "bg-red-600": dataIVR?.protocolo === "CONTINGENCIA",
              }
            )}
          >
            <h2 className="text-gray-100 text-xl font-bold">
              Protocolo Activo
            </h2>
            <span className="text-2xl font-bold text-center text-white flex justify-center my-4 items-center gap-2">
              {dataIVR?.protocolo === "NORMAL" && (
                <CheckCircleOutlineIcon sx={{ fontSize: 28 }} />
              )}

              {dataIVR?.protocolo === "CONTINUIDAD" && (
                <InfoOutlinedIcon sx={{ fontSize: 28 }} />
              )}

              {dataIVR?.protocolo === "CONTINGENCIA" && (
                <ErrorOutlineOutlinedIcon sx={{ fontSize: 28 }} />
              )}
              {dataIVR?.protocolo}
            </span>
          </div>

          <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between xl:row-start-3 xl:col-span-3 xl:col-start-7">
            <h2 className=" text-xl font-bold">Encuestas</h2>
            <div className="flex justify-between items-center mt-10">
              <span className="">Total de llamadas</span>
              <span className="text-xl font-bold text-fruit-salad-600">
                {dataIVR?.encuestas.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between md:order-1 xl:row-start-4 xl:col-start-1 xl:col-span-2 xl:row-span-2">
            <h2 className=" text-xl font-bold mb-2">Estados por hora</h2>

            <div className="w-full gap-4 flex flex-col">
              {dataIVR?.estadosPorHora.map((estado) => (
                <div
                  className="flex justify-between items-center"
                  key={estado.OrderBy}
                >
                  <span className="text-lg">{estado.Estado}</span>
                  <span className="text-xl font-bold text-fruit-salad-600">
                    {estado.Cantidad.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:col-span-2 xl:row-span-3 border ">
            <h2 className=" text-xl font-bold mb-7 text-start w-full">
              Métricas de LLamada
            </h2>
            <Gauge value={dataIVR?.nivelServicio as number} />

            <div className="space-y-2 mt-4">
              <div className="flex justify-between items-center">
                <span className="">LLamadas en cola</span>
                <span className="text-lg font-bold text-fruit-salad-600">
                  {dataIVR?.llamdaEnCola}
                </span>
              </div>

              <div className="flex justify-between items-center gap-4">
                <span className="">Tiempo maximo de llamadas en cola</span>
                <span className="text-lg font-bold text-fruit-salad-600 ">
                  {dataIVR?.tiempoMaximo}
                </span>
              </div>

              <div className="flex justify-between items-center gap-4">
                <span className="">Duracion de llamadas (Promedio)</span>
                <span className="text-lg font-bold text-fruit-salad-600">
                  {dataIVR?.duracionLlamadas}
                </span>
              </div>
              <div className="flex justify-between items-center gap-4">
                <span className="">Llamadas null</span>
                <span className="text-lg font-bold text-fruit-salad-600">
                  {dataIVR?.llamadasNull}
                </span>
              </div>
            </div>
          </div>

          <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:col-span-2 xl:row-span-3">
            <h2 className="text-[#067538] text-xl font-bold mb-11 text-start w-full">
              Agentes
            </h2>

            <ProgressCircleMedium
              title="Disponibilidad"
              color="#00bf50"
              progress={85.4}
              backgroundcolor="#e6e6e6"
              fontSize="1.5rem"
              size={104}
              text={`${dataIVR?.agentes.porcentaje}%`}
            />
            <div className="space-y-2 mt-4 w-full">
              {dataIVR?.agentes.info.map((agente) => (
                <div
                  className="flex justify-between items-center flex-wrap relative md:row-span-2"
                  key={agente.id}
                >
                  <span className="overflow-hidden text-sm font-bold text-ellipsis whitespace-nowrap w-4/5 top-auto absolute z-10 left-0 pl-3">
                    {agente.titulo}
                  </span>
                  <span className="text-lg font-bold text-fruit-salad-600 top-auto absolute z-10 right-0 pr-3">
                    {agente.valor}
                  </span>
                  <LinearProgress
                    value={agente.porcentaje}
                    variant="determinate"
                    sx={{
                      borderRadius: "16px",
                      height: 32,
                      width: "100%",
                      backgroundColor: "#e5e7eb",
                      "& .MuiLinearProgress-bar": {
                        borderRadius: "16px",
                        backgroundColor: "#00bf50",
                      },
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between xl:col-span-3 xl:row-span-2 xl:justify-start">
            <h2 className=" text-xl font-bold">Flujos activos</h2>
            <div className="flex items-center mt-12 gap-3 flex-wrap">
              {dataIVR?.flujosActivos.map((flujo) => (
                <span
                  key={flujo.id}
                  className={clsx("py-2 px-5 rounded-3xl font-semibold", {
                    "bg-gray-300": !flujo.on,
                    "bg-[#00bf50] text-[#FFF]": flujo.on,
                  })}
                >
                  {flujo.text}
                </span>
              ))}
            </div>
          </div>
          <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center md:row-span-2 xl:row-start-2 xl:col-start-10 xl:col-span-2 xl:row-span-4">
            <h2 className="text-[#067538] text-xl font-bold text-start w-full ">
              Llamadas por skill
            </h2>
            <div className="space-y-2 w-full ">
              {dataIVR?.llamadasPorSkills.map((skill) => (
                <div
                  className="flex justify-between items-center flex-wrap"
                  key={skill.id}
                >
                  <span className="overflow-hidden text-ellipsis whitespace-nowrap text-sm">
                    {skill.Title}
                  </span>
                  <span className="text-lg font-bold text-fruit-salad-600">
                    {skill.value?.toLocaleString()}
                  </span>
                  <LinearProgress
                    value={skill.porcentaje}
                    variant="determinate"
                    sx={{
                      borderRadius: "4px",
                      height: 10,
                      width: "100%",
                      backgroundColor: "#e5e7eb",
                      "& .MuiLinearProgress-bar": {
                        borderRadius: "4px",
                        backgroundColor: "#00bf50",
                      },
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
