import clsx from "clsx";
import { SwitchGeneral } from "@/src/styles";

export const SectionRequestTracking = () => {
  const DataSeguimiento = [
    {
      id: 1,
      name: "Seguimiento de Solicitudes Directo",
      fecha: "2023-10-30 17:08:44.453",
      activo: true,
    },
    {
      id: 2,
      name: "	Seguimiento de Solicitudes AUTOMATIZADO",
      fecha: "2023-10-30 17:11:55.450",
      activo: false,
    },
  ];
  return (
    <>
      <h2 className="text-2xl font-semibold py-5 mt-5">
        Seguimiento de solicitudes
      </h2>
      <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
        {DataSeguimiento.map((seguimiento, index) => (
          <div
            className={clsx(
              "w-full h-auto flex justify-between items-center p-4",
              {
                " border-t-2": index === DataSeguimiento.length - 1,
                // "opacity-30": !flujo.activo,
              }
            )}
            key={seguimiento.id}
          >
            <div className="h-12 flex flex-col content-between">
              <label className="font-semibold">{seguimiento.name}</label>
              <label className="text-sm text-gray-500">
                {seguimiento.fecha}
              </label>
            </div>
            <SwitchGeneral checked={seguimiento.activo} />
          </div>
        ))}
      </div>
    </>
  );
};
