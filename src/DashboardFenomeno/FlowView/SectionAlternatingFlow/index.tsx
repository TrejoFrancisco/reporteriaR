import { authOptions } from "@/src/lib/authOptions";
import { getFlujosAlternos } from "@/src/services/api/phenomenon";
import clsx from "clsx";
import { getServerSession } from "next-auth";
import { dataResponseAlternatingFlow } from "./interfaces";
import { SwitchActiveAlternatingFlow } from "./SwitchActiveAlternatingFlow";

export const SectionAlternatingFlow = async () => {
  const data = await getServerSession(authOptions);
  const listFlujosAlternos: dataResponseAlternatingFlow =
    await getFlujosAlternos(data?.user.access_token as string);

  if (!listFlujosAlternos) {
    return (
      <>
        <h2 className="text-2xl font-semibold py-5 ">Flujos alternos</h2>
        <span className="w-full h-32 flex justify-center items-center bg-slate-200 rounded-lg">
          Hubo un error. Inténtelo de nuevo.
        </span>
      </>
    );
  }

  return (
    <>
      <h2 className="text-2xl font-semibold py-5 mt-5">Flujos alternos</h2>
      <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
        {listFlujosAlternos.data.map((flujo, index) => (
          <div
            className={clsx(
              "w-full h-auto flex justify-between items-center p-4",
              {
                " border-t-2": index === listFlujosAlternos.data.length - 1,
              }
            )}
            key={flujo.ID}
          >
            <label className="font-semibold">{flujo.MENSAJE}</label>

            <SwitchActiveAlternatingFlow
              id={flujo.ID}
              name={flujo.MENSAJE}
              status={flujo.ESTATUS}
            />
          </div>
        ))}
      </div>
    </>
  );
};
