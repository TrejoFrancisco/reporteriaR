"use client";

import React, { useState } from "react";
import Skeleton from "@mui/material/Skeleton";

export const SkeletonDashboard = () => {

  return (
    <div className="grid z-10 bg-gray-100 w-full h-full absolute left-0 top-0 p-6 gap-4 overflow-auto md:grid-cols-3 md:grid-rows-[112px_388px_1fr] xl:grid-rows-[80px_204px_1fr]">
      {/* Header */}
      <div className="flex bg-white p-4 mb-4 justify-between items-center shadow-md w-full flex-col h-40 rounded-lg md:flex-row flex-wrap md:h-28 md:col-span-3 xl:h-20">
        <Skeleton variant="rounded" width={240} height={48} />
        <Skeleton variant="text" width={220} height={40} />
        <Skeleton variant="text" width={180} height={28} />
      </div>

      {/* ILLA TOTAL, IVR, ACD */}
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="w-full h-full bg-white p-5 shadow-md rounded-lg flex flex-col justify-between items-center xl:flex-row xl:flex-wrap"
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
      <div className="w-full h-full bg-white p-5 shadow-md rounded-lg grid grid-rows-[28_1fr] md:col-span-3 content-center items-center">
        <Skeleton variant="text" width={140} height={24} />
        <Skeleton variant="rounded" height={128} />
      </div>
    </div>
  );
};
