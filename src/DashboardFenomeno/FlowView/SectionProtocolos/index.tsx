import clsx from "clsx";
import { SwitchGeneral } from "@/src/styles";

export const SectionProtocolos = () => {
  const DataProtocolo = [
    {
      id: 1,
      status: "Activo",
      flujo: "Normal",
      fecha: "2024-01-17 08:34:36.637",
      activo: true,
    },
    {
      id: 2,
      status: "Inactivo",
      flujo: "Contigencia",
      fecha: "2024-01-17 08:34:36.637",
      activo: false,
    },
    {
      id: 3,
      status: "Inactivo",
      flujo: "Continuidad",
      fecha: "2024-01-17 08:34:36.637",
      activo: false,
    },
  ];
  return (
    <>
      <h2 className="text-2xl font-semibold py-5">Protocolos</h2>
      <div className=" w-full px-5 flex justify-evenly flex-wrap gap-y-5 MuiGrid2-root MuiGrid2-container MuiGrid2-direction-xs-row MuiGrid2-spacing-xs-2 MuiGrid2-spacing-sm-3">
        {DataProtocolo.map((protocolo) => (
          <div
            className={clsx(
              "w-full rounded-md max-w-xs p-5 px-8 flex flex-wrap justify-between",
              {
                "shadow-lg shadow-[#4479B4]/75 bg-[#4479B4]": protocolo.activo,
                "shadow-md bg-white": !protocolo.activo,
              }
            )}
            key={protocolo.id}
          >
            <div
              className={clsx("text-sm my-1 w-1/2 font-semibold", {
                "text-white": protocolo.activo,
                "text-black": !protocolo.activo,
              })}
              color={protocolo.activo ? "#FFF" : "#000"}
            >
              {protocolo.status}
            </div>
            <SwitchGeneral checked={protocolo.activo} />
            <p
              className={clsx("font-semibold m-0 w-full text-lg", {
                "text-[#5BA0C3]": !protocolo.activo,
                "text-white": protocolo.activo,
              })}
            >
              {protocolo.flujo}
            </p>
            <p
              className={clsx("font-semibold m-0 w-full text-lg", {
                "text-gray-400": !protocolo.activo,
                "text-white": protocolo.activo,
              })}
            >
              {protocolo.fecha}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};
