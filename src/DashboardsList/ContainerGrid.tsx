import React from "react";
import { Dashboard } from "./interfaces";
import Grow from "@mui/material/Grow";
import { DashboardDetailLink } from "./DashboardDetailLink";

export const ContainerGrid = ({ dashboards }: { dashboards: Dashboard[] }) => {
  return (
    <div className="w-full flex justify-evenly flex-wrap px-6 b2g-slate-500 gap-y-4 items-start lg:hidden">
      {dashboards?.map((dashboard, index) => (
        <Grow
          key={dashboard.FIIDDASHBOARD}
          in={true}
          style={{ transformOrigin: "0 0 0" }}
          {...{ timeout: index * 100 }}
        >
          <div className="w-80 h-80 bg-white p-4 border-t-[#5BA0C3] rounded-md border-t-2 shadow-[rgba(114,_117,_120,_0.14)_0px_9px_16px,_rgba(179,_181,_183,_0.38)_0px_2px_2px] flex flex-col gap-2 items-center justify-around">
            <h3 className="w-8 h-8 bg-[#5BA0C3] text-white rounded-full flex items-center justify-center">
              {dashboard.FIIDDASHBOARD}
            </h3>

            <span className="font-semibold text-[#5BA0C3]">
              {dashboard.FCNOMBREDASHBOARD}
            </span>
            <span className="font-semibold">{dashboard.FCDESCRIPCION}</span>
            <div className="w-full flex justify-between">
              <span className="text-[#b5b5b5] font-semibold">
                Usuario creador:
              </span>
              <span className="font-semibold">
                {dashboard.FIIDUSUARIOCREADOR}
              </span>
            </div>
            <div className="w-full flex justify-between">
              <span className="text-[#b5b5b5] font-semibold">
                Nombre de grupo:
              </span>
              <span className="font-semibold">{dashboard.FCNOMBREGRUPO}</span>
            </div>
            <div className="w-full flex justify-between">
              <span className="text-[#b5b5b5] font-semibold">
                Fecha de creación:
              </span>
              <span className="font-semibold">{dashboard.FDFECHACREACION}</span>
            </div>
            <div className="w-full flex justify-between">
              <span className="text-[#b5b5b5] font-semibold">
                Fecha actualización:
              </span>
              <span className="font-semibold">
                {dashboard.FDFECHAULTIMAACTUALIZACION ?? "sin dato"}
              </span>
            </div>

            <div className="w-full flex justify-between">
              <span className="text-[#b5b5b5] font-semibold">
                Usuario última actialización:
              </span>
              <span className="font-semibold">
                {dashboard.FDFECHAULTIMAACTUALIZACION ?? "sin dato"}
              </span>
            </div>

            <DashboardDetailLink dashboardName={dashboard.FCNOMBREDASHBOARD} />
          </div>
        </Grow>
      ))}
    </div>
  );
};
