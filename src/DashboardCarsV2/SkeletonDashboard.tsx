"use client";

import React, { useEffect, useState } from "react";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { LinearProgress } from "@mui/material";

export const SkeletonDashboard = () => {
  const [widths, setWidths] = useState<number[]>([
    220, 189, 224, 120, 260, 145,
  ]);

  return (
    <div className="grid z-10 bg-gray-100 w-full h-full absolute left-0 top-0 p-6 gap-4 overflow-auto md:grid-cols-2 md:grid-rows-[112px_388px_276px_184px_556px_395px_384px] xl:grid-cols-11 xl:grid-rows-[80px_204px_140px_auto]">
      {/* Header */}
      <div className="flex bg-white p-4 mb-4 justify-between items-center shadow-md w-full flex-col h-40 rounded-lg md:flex-row flex-wrap md:h-28 md:col-span-2 xl:col-span-11 xl:h-20">
        <Skeleton variant="rounded" width={240} height={48} />
        <Skeleton variant="text" width={220} height={40} />
        <Skeleton variant="text" width={180} height={28} />
      </div>

      {/* ILLA TOTAL, IVR, ACD */}
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:flex-row xl:flex-wrap xl:col-span-3"
        >
          <Skeleton variant="text" width="80%" height={32} />
          <Skeleton variant="circular" width={130} height={130} />
          <div className="space-y-3 w-3/4 mt-4 xl:w-3/5">
            {[...Array(3)].map((_, i) => (
              <div className="flex justify-between" key={i}>
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="30%" />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Protocolo activo */}
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between xl:col-span-2">
        <Skeleton variant="text" width={140} height={24} />
        <Skeleton variant="rounded" height={48} />
      </div>

      {/* Encuestas */}
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between xl:row-start-3 xl:col-span-3 xl:col-start-7">
        <Skeleton variant="text" width={120} height={24} />
        <div className="mt-10 flex justify-between items-center">
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="20%" />
        </div>
      </div>

      {/* Estados por hora */}
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between md:order-1 xl:row-start-4 xl:col-start-1 xl:col-span-2 xl:row-span-2">
        <Skeleton variant="text" width={200} height={28} />
        <div className="space-y-4 mt-4">
          {[...Array(5)].map((_, i) => (
            <div className="flex justify-between" key={i}>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="30%" />
            </div>
          ))}
        </div>
      </div>

      {/* Métricas de Llamada */}
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:col-span-2 xl:row-span-3">
        <Skeleton variant="text" width="90%" height={24} />
        <Skeleton
          variant="circular"
          width={150}
          height={150}
          className="my-4"
        />
        <div className="space-y-2 w-full mt-4">
          {[...Array(4)].map((_, i) => (
            <div className="flex justify-between items-center" key={i}>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="30%" />
            </div>
          ))}
        </div>
      </div>

      {/* Agentes */}
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:col-span-2 xl:row-span-3">
        <Skeleton variant="text" width="80%" height={24} />
        <Skeleton
          variant="circular"
          width={104}
          height={104}
          className="my-4"
        />
        <div className="space-y-4 w-full">
          {[...Array(4)].map((_, i) => (
            <div key={i}>
              <LinearProgress
                variant="indeterminate"
                sx={{
                  height: 32,
                  borderRadius: "16px",
                  backgroundColor: "#e5e7eb",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: "16px",
                    backgroundColor: "#d2d2d2",
                  },
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Flujos activos */}
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between xl:col-span-3 xl:row-span-2 xl:justify-start">
        <Skeleton variant="text" width="40%" height={32} />
        <div className="flex flex-wrap mt-12 gap-3">
          {widths.map((width, i) => {
            return (
              <Skeleton
                key={i}
                variant="rounded"
                width={width}
                height={36}
                className="rounded-full"
                sx={{
                  borderRadius: 16,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Llamadas por skill */}
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center md:row-span-2 xl:row-start-2 xl:col-start-10 xl:col-span-2 xl:row-span-4">
        <Skeleton variant="text" width="60%" height={24} />
        <div className="space-y-4 w-full mt-4">
          {[...Array(12)].map((_, i) => (
            <div key={i}>
              <div className="flex justify-between">
                <Skeleton variant="text" width="70%" />
                <Skeleton variant="text" width="20%" />
              </div>
              <LinearProgress
                variant="indeterminate"
                sx={{
                  height: 10,
                  borderRadius: "4px",
                  backgroundColor: "#e5e7eb",
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: "#d2d2d2",
                  },
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
