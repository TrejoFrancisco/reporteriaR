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

export const DashboardCars = () => {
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
        <div className="grid z-10 bg-gray-100 w-full h-full absolute left-0 top-0 p-6 gap-4 overflow-auto md:grid-cols-3 md:grid-rows-[112px_388px_1fr] xl:grid-rows-[80px_204px_1fr]">
          <div className="flex bg-white p-4 mb-4 justify-between items-center shadow-md w-full flex-col h-40 rounded-lg md:flex-row flex-wrap md:h-28 md:col-span-3 xl:h-20">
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
              className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:flex-row xl:flex-wrap"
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
              "w-full h-full p-5 shadow-md rounded-lg flex flex-col justify-between md:col-span-3",
              {
                "bg-green-600": dataIVR?.protocolo === "NORMAL",
                "bg-yellow-500": dataIVR?.protocolo === "CONTINUIDAD",
                "bg-red-600": dataIVR?.protocolo === "CONTINGENCIA",
              }
            )}
          >
            <h2 className="text-gray-100 text-3xl font-bold">
              Protocolo Activo
            </h2>
            <span className="text-9xl font-bold text-center text-white flex justify-center my-4 items-center gap-2 h-5/6">
              {dataIVR?.protocolo === "NORMAL" && (
                <CheckCircleOutlineIcon sx={{ fontSize: 128 }} />
              )}

              {dataIVR?.protocolo === "CONTINUIDAD" && (
                <InfoOutlinedIcon sx={{ fontSize: 128 }} />
              )}

              {dataIVR?.protocolo === "CONTINGENCIA" && (
                <ErrorOutlineOutlinedIcon sx={{ fontSize: 1 | 28 }} />
              )}
              {dataIVR?.protocolo}
            </span>
          </div>
        </div>
      )}
    </>
  );
};
