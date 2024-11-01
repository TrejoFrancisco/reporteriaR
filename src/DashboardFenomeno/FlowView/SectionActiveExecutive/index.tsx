
import clsx from "clsx";
import { SwitchGeneral } from "@/src/styles";

export const SectionActiveExecutive = () => {
  const DataEjecutivo = [
    {
      id: 1,
      name: "Sin Ejecutivo Directo",
      fecha: "2023-05-17 09:05:25.430",
      activo: true,
    },
    {
      id: 2,
      name: "Ejecutivo Directo 5",
      fecha: "2023-05-23 12:36:34.397",
      activo: false,
    },
    {
      id: 3,
      name: "Ejecutivo Directo 2",
      fecha: "2024-02-12 14:14:29.167",
      activo: false,
    },
  ];

  return (
    <>
      <h2 className="text-2xl font-semibold py-5 mt-5">Ejecutivo directo</h2>
      <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
        {DataEjecutivo.map((ejecutivo, index) => (
          <div
            className={clsx(
              "w-full h-auto flex justify-between items-center p-4",
              {
                " border-b-2": index !== DataEjecutivo.length - 1,
                // "opacity-30": !flujo.activo,
              }
            )}
            key={ejecutivo.id}
          >
            <div className="h-12 flex flex-col content-between">
              <label className="font-semibold">{ejecutivo.name}</label>
              <label className="text-sm text-gray-500">{ejecutivo.fecha}</label>
            </div>
            <SwitchGeneral checked={ejecutivo.activo} />
          </div>
        ))}
      </div>
    </>
  );
};
