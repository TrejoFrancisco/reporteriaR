import clsx from "clsx";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";
import { getSeguimientoSolicitudes } from "@/src/services/api/phenomenon";
import { dataSeguimiento } from "./interfaces";
import { SwitchActiveSeguimiento } from "./SwitchActiveSeguimiento";

export const SectionRequestTracking = async () => {
  const data = await getServerSession(authOptions);
  const dataSeguimiento: dataSeguimiento = await getSeguimientoSolicitudes(
    data?.user.access_token as string
  );

  if (!dataSeguimiento) {
    return (
      <>
        <h2 className="text-2xl font-semibold">Seguimiento de solicitudes</h2>
        <span className="w-full h-32 flex justify-center items-center bg-slate-200 rounded-lg">
          Hubo un error. Inténtelo de nuevo.
        </span>
      </>
    );
  }

  return (
    <>
      <h2 className="text-2xl font-semibold mt-5">
        Seguimiento de solicitudes
      </h2>
      <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
        {dataSeguimiento.data.map((seguimiento, index) => (
          <div
            className={clsx(
              "w-full h-auto flex justify-between items-center p-4",
              {
                " border-t-2": index === dataSeguimiento.data.length - 1,
              }
            )}
            key={seguimiento.ID}
          >
            <label className="font-semibold">{seguimiento.MENSAJE}</label>
            <SwitchActiveSeguimiento
              id={seguimiento.ID}
              name={seguimiento.MENSAJE}
              status={seguimiento.ESTATUS}
            />
          </div>
        ))}
      </div>
    </>
  );
};
