import { SwitchGeneral } from "@/src/styles";
import clsx from "clsx";

export const SectionAlternatingFlow = () => {
  const DataFlujosAlternos = [
    {
      id: 1,
      name: "Flujo Normal",
      fecha: "2024-01-17 08:34:36.637",
      activo: true,
    },
    {
      id: 2,
      name: "Flujo Emergencia",
      fecha: "2023-05-23 12:36:34.397",
      activo: false,
    },
  ];
  return (
    <>
      <h2 className="text-2xl font-semibold py-5 mt-5">Flujos alternos</h2>
      <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
        {DataFlujosAlternos.map((flujo, index) => (
          <div
            className={clsx(
              "w-full h-auto flex justify-between items-center p-4",
              {
                " border-t-2": index === DataFlujosAlternos.length - 1,
                // "opacity-30": !flujo.activo,
              }
            )}
            key={flujo.id}
          >
            <div className="h-12 flex flex-col content-between">
              <label className="font-semibold">{flujo.name}</label>
              <label className="text-sm text-gray-500">
                {flujo.fecha}
              </label>
            </div>
            <SwitchGeneral checked={flujo.activo} />
          </div>
        ))}
      </div>
    </>
  );
};
