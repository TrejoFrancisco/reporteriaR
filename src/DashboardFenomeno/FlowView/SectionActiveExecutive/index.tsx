import clsx from "clsx";
import { SwitchGeneral } from "@/src/styles";
import { getEjecutivoDirecto } from "@/src/services/api/phenomenon";
import { dataResponseEjecutivo } from "./interfaces";
import { SwitchActiveEjecutivo } from "./SwitchActiveEjecutivo";

export const SectionActiveExecutive = async () => {
  const dataEjecutivo: dataResponseEjecutivo = await getEjecutivoDirecto();
  if (!dataEjecutivo) {
    return (
      <>
        <h2 className="text-2xl font-semibold">Ejecutivo directo</h2>
        <span className="w-full h-32 flex justify-center items-center bg-slate-200 rounded-lg">
          Hubo un error. Inténtelo de nuevo.
        </span>
      </>
    );
  }
  return (
    <>
      <h2 className="text-2xl font-semibold mt-5">Ejecutivo directo</h2>
      <div className="w-full h-auto flex py-2 rounded-md shadow-md bg-white flex-col">
        {dataEjecutivo.data.map((ejecutivo, index) => (
          <div
            className={clsx(
              "w-full h-auto flex justify-between items-center p-4",
              {
                " border-b-2": index !== dataEjecutivo.data.length - 1,
              }
            )}
            key={ejecutivo.ID}
          >
            <label className="font-semibold">{ejecutivo.MENSAJE}</label>

            <SwitchActiveEjecutivo
              id={ejecutivo.ID}
              name={ejecutivo.MENSAJE}
              status={ejecutivo.ESTATUS}
            />
          </div>
        ))}
      </div>
    </>
  );
};
