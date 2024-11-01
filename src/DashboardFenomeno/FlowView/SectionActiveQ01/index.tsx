"use client";
import clsx from "clsx";
import { FlowContainer, Label, TitlesContainer } from "../../styles";
import { SwitchGeneral } from "@/src/styles";

export const SectionActiveQ01 = () => {
  const DataQ01 = [
    {
      id: 1,
      name: "Sin Luz Total Directo",
      fecha: "2023-10-30 17:08:03.493",
      activo: true,
    },
    {
      id: 2,
      name: "Sin Luz Total AUTOMATIZADO",
      fecha: "2023-10-30 17:09:43.263",
      activo: false,
    },
  ];
  return (
    <>
      <h2 className="text-2xl font-semibold py-5 mt-5">Q01 activo</h2>
      <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
        {DataQ01.map((q01, index) => (
          <div
            key={q01.id}
            className={clsx(
              "w-full h-auto flex justify-between items-center p-4",
              {
                " border-t-2": index === DataQ01.length - 1,
                // "opacity-30": !flujo.activo,
              }
            )}
          >
            <div className="h-12 flex flex-col content-between">
              <label className="font-semibold">{q01.name}</label>
              <label className="text-sm text-gray-500">{q01.fecha}</label>
            </div>
            <SwitchGeneral checked={q01.activo} />
          </div>
        ))}
      </div>
    </>
  );
};
