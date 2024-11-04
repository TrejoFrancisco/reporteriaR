import clsx from "clsx";
import { getListProtocolos } from "@/src/services/api/phenomenon";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";
import { SwitchActiveProtocolo } from "./SwitchActiveProtocolo";
import { ApiResponse } from "./interfaces";

export const SectionProtocolos = async () => {
  const data = await getServerSession(authOptions);
  const dataProtocolos: ApiResponse = await getListProtocolos(
    data?.user.access_token as string
  );

  if (!dataProtocolos) {
    return (
      <>
        <h2 className="text-2xl font-semibold py-5 ">Protocolos</h2>
        <span className="w-full h-36 flex justify-center items-center bg-slate-200 rounded-lg">
          Hubo un error. Inténtelo de nuevo.
        </span>
      </>
    );
  }

  return (
    <>
      <h2 className="text-2xl font-semibold py-5">Protocolos</h2>
      <div className="w-full px-5 flex justify-evenly flex-wrap gap-5 MuiGrid2-root MuiGrid2-container MuiGrid2-direction-xs-row MuiGrid2-spacing-xs-2 MuiGrid2-spacing-sm-3">
        {dataProtocolos?.data.map((protocolo) => (
          <div
            className={clsx(
              "w-full rounded-md max-w-72 p-5 px-8 flex flex-wrap justify-between",
              {
                "shadow-lg shadow-[#4479B4]/75 bg-[#4479B4]":
                  protocolo.ESTATUS === 1,
                "shadow-md bg-white": protocolo.ESTATUS !== 1,
              }
            )}
            key={protocolo.ID}
          >
            <div
              className={clsx("text-sm my-1 w-1/2 font-semibold", {
                "text-white": protocolo.ESTATUS === 1,
                "text-black": protocolo.ESTATUS !== 1,
              })}
              color={protocolo.ESTATUS === 1 ? "#FFF" : "#000"}
            >
              {protocolo.ESTATUS === 1 ? "Activo" : "Inactivo"}
            </div>
            <SwitchActiveProtocolo
              status={protocolo.ESTATUS}
              protocoloID={protocolo.ID}
            />
            <p
              className={clsx("font-semibold m-0 w-full text-lg", {
                "text-[#5BA0C3]": protocolo.ESTATUS !== 1,
                "text-white": protocolo.ESTATUS === 1,
              })}
            >
              {protocolo.PROTOCOLO}
            </p>
            <p
              className={clsx("font-semibold m-0 w-full text-lg", {
                "text-gray-400": protocolo.ESTATUS !== 1,
                "text-white": protocolo.ESTATUS === 1,
              })}
            >
              {protocolo.ULTIMAFECHAACTUALZIACION}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};
